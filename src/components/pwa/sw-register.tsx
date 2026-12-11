"use client"

import { useEffect } from "react"

const STATIC_RE = /\/_next\/static\/|\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|webmanifest)$/i

export default function SwRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return
    if (!("serviceWorker" in navigator)) return

    let disposed = false

    const warmStaticAssets = () => {
      try {
        const urls = new Set<string>()
        for (const entry of performance.getEntriesByType("resource")) {
          const name = entry.name
          if (!name.startsWith(location.origin)) continue
          const path = new URL(name).pathname
          if (path === "/sw.js") continue
          if (STATIC_RE.test(path)) urls.add(name)
        }
        for (const url of urls) fetch(url).catch(() => {})
      } catch {}
    }

    const startWarm = () => {
      if (navigator.serviceWorker.controller) {
        warmStaticAssets()
      } else {
        navigator.serviceWorker.addEventListener("controllerchange", warmStaticAssets, { once: true })
      }
    }

    ;(async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" })
        if (disposed) return

        const promptSkip = (sw: ServiceWorker) => {
          sw.addEventListener("statechange", () => {
            if (sw.state === "installed" && navigator.serviceWorker.controller) {
              sw.postMessage("SKIP_WAITING")
            }
          })
        }

        if (registration.waiting && navigator.serviceWorker.controller) {
          registration.waiting.postMessage("SKIP_WAITING")
        }
        if (registration.installing) promptSkip(registration.installing)

        registration.addEventListener("updatefound", () => {
          const sw = registration.installing
          if (sw) promptSkip(sw)
        })

        startWarm()
      } catch {
        // Registration failed: the app keeps working normally without offline support.
      }
    })()

    return () => {
      disposed = true
    }
  }, [])

  return null
}
