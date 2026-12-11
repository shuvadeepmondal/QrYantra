/* QRYantra service worker */
"use strict"

const VERSION = "v1"
const PRECACHE = `qr-precache-${VERSION}`
const STATIC_CACHE = `qr-static-${VERSION}`
const PAGE_CACHE = `qr-pages-${VERSION}`
const OFFLINE_URL = "/offline.html"
const APP_ROUTES = ["/", "/generator"]

const PRECACHE_URLS = [
  OFFLINE_URL,
  "/manifest.webmanifest",
  "/QrYantra.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
]

const STATIC_PATH_RE = /^\/_next\/static\//
const ASSET_EXT_RE = /\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|webmanifest)$/i

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE)
      await Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {})
        )
      )
    })()
  )
})

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const allowed = new Set([PRECACHE, STATIC_CACHE, PAGE_CACHE])
      const names = await caches.keys()
      await Promise.all(
        names
          .filter((name) => name.startsWith("qr-") && !allowed.has(name))
          .map((name) => caches.delete(name))
      )
      await warmAppPages()
      await self.clients.claim()
    })()
  )
})

async function warmAppPages() {
  const pageCache = await caches.open(PAGE_CACHE)
  await Promise.all(
    APP_ROUTES.map(async (route) => {
      try {
        const html = await fetch(route, { cache: "no-cache" })
        if (html.ok && !html.redirected) await pageCache.put(route, html)
      } catch (_) {}
      try {
        // Next redirects bare RSC:1 requests (307 -> /?_rsc); the followed
        // response is the real flight payload, so cache it despite redirected.
        const rsc = await fetch(route, { headers: { RSC: "1" }, cache: "no-cache" })
        if (rsc.ok) await pageCache.put(`/__rsc__${route}`, rsc)
      } catch (_) {}
    })
  )
}

function isCacheableStatic(url) {
  return STATIC_PATH_RE.test(url.pathname) || ASSET_EXT_RE.test(url.pathname)
}

self.addEventListener("fetch", (event) => {
  const request = event.request
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname === "/sw.js") return

  if (isCacheableStatic(url)) {
    event.respondWith(cacheFirst(request))
    return
  }
  if (request.mode === "navigate" || request.headers.get("RSC") === "1" || url.searchParams.has("_rsc")) {
    event.respondWith(networkFirstPage(request))
    return
  }
})

async function matchAny(keys, request) {
  for (const key of keys) {
    const cache = await caches.open(key)
    const hit = await cache.match(request, { ignoreVary: true })
    if (hit) return hit
  }
  return null
}

async function cacheFirst(request) {
  const cached = await matchAny([STATIC_CACHE, PRECACHE], request)
  if (cached) return cached
  const response = await fetch(request)
  if (response && response.status === 200 && response.type === "basic" && !response.redirected) {
    try {
      const cache = await caches.open(STATIC_CACHE)
      await cache.put(request, response.clone())
    } catch (_) {}
  }
  return response
}

function pageCacheKey(request, isRsc) {
  const url = new URL(request.url)
  return isRsc ? `/__rsc__${url.pathname}` : url.pathname + url.search
}

function isRscRequest(request, url) {
  return request.headers.get("RSC") === "1" || url.searchParams.has("_rsc")
}

async function networkFirstPage(request) {
  const url = new URL(request.url)
  const isRsc = isRscRequest(request, url)
  const key = pageCacheKey(request, isRsc)
  try {
    const response = await fetch(request)
    if (response && response.status === 200 && response.type === "basic" && !response.redirected) {
      try {
        const cache = await caches.open(PAGE_CACHE)
        await cache.put(key, response.clone())
      } catch (_) {}
    }
    return response
  } catch (err) {
    const cache = await caches.open(PAGE_CACHE)
    const cached = await cache.match(key, { ignoreVary: true })
    if (cached) return cached
    if (!isRsc) {
      try {
        const precache = await caches.open(PRECACHE)
        const fallback = await precache.match(OFFLINE_URL, { ignoreVary: true })
        if (fallback) return fallback
      } catch (_) {}
    }
    throw err
  }
}
