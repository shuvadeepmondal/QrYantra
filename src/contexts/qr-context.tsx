"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

type ECC = "L" | "M" | "Q" | "H"

export type QRSettings = {
  text: string
  size: number
  margin: number
  ecc: ECC
  colorDark: string
  colorLight: string
  logoFile?: File | null
  logoRadius: number
  logoScale: number // percentage of QR width (0-1)
}

type QRContextValue = {
  settings: QRSettings
  setSettings: React.Dispatch<React.SetStateAction<QRSettings>>
  reset: () => void
  theme: "light" | "dark"
  toggleTheme: () => void
  hydrated: boolean
}

const defaultSettings: QRSettings = {
  text: "https://example.com",
  size: 512,
  margin: 4,
  ecc: "M",
  colorDark: "#111827", // zinc-900
  colorLight: "#ffffff",
  logoFile: null,
  logoRadius: 12,
  logoScale: 0.18,
}

const QRContext = createContext<QRContextValue | undefined>(undefined)

export function QRProvider({ children }: { children: React.ReactNode }) {
  // SSR-safe initial state: identical on server and first client render.
  // Persisted values are restored in the effect below, after hydration.
  const [settings, setSettings] = useState<QRSettings>(defaultSettings)
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("qr:settings")
      if (raw) setSettings({ ...defaultSettings, ...JSON.parse(raw) })
      const saved = localStorage.getItem("qr:theme") as "light" | "dark" | null
      if (saved === "light" || saved === "dark") setTheme(saved)
      else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark")
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem("qr:settings", JSON.stringify({ ...settings, logoFile: undefined }))
  }, [settings, hydrated])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem("qr:theme", theme)
    const root = document.documentElement
    if (theme === "dark") root.classList.add("dark")
    else root.classList.remove("dark")
  }, [theme, hydrated])

  const value: QRContextValue = useMemo(
    () => ({
      settings,
      setSettings,
      reset: () => setSettings(defaultSettings),
      theme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
      hydrated,
    }),
    [settings, theme, hydrated]
  )

  return <QRContext.Provider value={value}>{children}</QRContext.Provider>
}

export function useQR() {
  const ctx = useContext(QRContext)
  if (!ctx) throw new Error("useQR must be used within QRProvider")
  return ctx
}
