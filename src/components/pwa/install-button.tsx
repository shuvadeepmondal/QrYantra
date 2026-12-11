"use client"

import { useEffect, useRef, useState } from "react"
import { Download, Share } from "lucide-react"

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

const buttonClass =
  "inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"

export default function InstallButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [iosVisible, setIosVisible] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    if (standalone) {
      setInstalled(true)
      return
    }

    const ua = navigator.userAgent
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    setIsIOS(ios)

    const onPrompt = (event: Event) => {
      event.preventDefault()
      setDeferred(event as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferred(null)
    }
    window.addEventListener("beforeinstallprompt", onPrompt)
    window.addEventListener("appinstalled", onInstalled)
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt)
      window.removeEventListener("appinstalled", onInstalled)
    }
  }, [])

  useEffect(() => {
    if (!iosVisible) return
    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIosVisible(false)
      }
    }
    document.addEventListener("mousedown", onMouseDown)
    return () => document.removeEventListener("mousedown", onMouseDown)
  }, [iosVisible])

  if (installed) return null

  const install = async () => {
    if (!deferred) return
    try {
      await deferred.prompt()
      await deferred.userChoice
    } catch {}
    setDeferred(null)
  }

  if (isIOS) {
    return (
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setIosVisible((visible) => !visible)}
          className={buttonClass}
          aria-label="Add to Home Screen"
          title="Add to Home Screen"
          aria-expanded={iosVisible}
        >
          <Share className="h-4 w-4" />
          <span className="hidden sm:inline">Install</span>
        </button>
        {iosVisible && (
          <div
            className="absolute right-0 top-full mt-2 w-60 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-sm shadow-lg z-20"
            role="status"
          >
            <p className="font-medium mb-1">Add to Home Screen</p>
            <p className="text-xs leading-relaxed text-gray-600 dark:text-zinc-400">
              Tap the <strong>Share</strong> icon in Safari, then choose{" "}
              <strong>Add to Home Screen</strong>.
            </p>
          </div>
        )}
      </div>
    )
  }

  if (deferred) {
    return (
      <button
        type="button"
        onClick={install}
        className={buttonClass}
        aria-label="Install app"
        title="Install app"
      >
        <Download className="h-4 w-4" />
        <span className="hidden sm:inline">Install</span>
      </button>
    )
  }

  return null
}
