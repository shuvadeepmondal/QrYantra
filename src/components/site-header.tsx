"use client"

import Link from "next/link"
import ThemeToggle from "@/components/layout/theme-toggle"
import InstallButton from "@/components/pwa/install-button"

export default function SiteHeader() {
  return (
    <header className="nav-surface sticky top-0 z-50 px-3 sm:px-4">
      <div className="mx-auto mt-4 flex w-full max-w-[1110px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0C1311]/90 px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.3),0_14px_34px_-18px_rgba(0,0,0,0.65)] backdrop-blur supports-[backdrop-filter]:bg-[#0C1311]/75 sm:mt-5 sm:gap-6 sm:px-8 sm:py-4">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 sm:gap-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/QrYantra.png"
            alt="QrYantra logo"
            className="h-9 w-9 shrink-0 rounded-lg object-contain sm:h-11 sm:w-11"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-[15px] font-semibold tracking-tight text-white transition-opacity duration-fast ease-premium group-hover:opacity-85">
              QrYantra
            </span>
            <span className="hidden text-xs text-white/55 sm:block">Powered by SDM</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <InstallButton />
        </div>
      </div>
    </header>
  )
}
