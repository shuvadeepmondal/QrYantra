"use client"

import { Moon, Sun } from 'lucide-react'
import { useQR } from "@/contexts/qr-context"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useQR()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-outline btn-sm h-10 sm:h-11 sm:px-4"
      aria-label="Toggle theme"
      title="Toggle light/dark"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {/* <span className="hidden md:inline">{theme === "dark" ? "Light" : "Dark"}</span> */}
    </button>
  )
}
