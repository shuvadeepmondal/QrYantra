"use client"

import { useEffect } from "react"

export function useBodyBgSync(selector: string) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(selector)
    if (!root) return

    const sync = () => {
      const token = getComputedStyle(root).getPropertyValue("--background").trim()
      document.body.style.backgroundColor = token ? `hsl(${token})` : ""
    }

    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => {
      observer.disconnect()
      document.body.style.backgroundColor = ""
    }
  }, [selector])
}
