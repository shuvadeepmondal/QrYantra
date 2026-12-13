"use client"

import Link from "next/link"
import ThemeToggle from "@/components/layout/theme-toggle"
import InstallButton from "@/components/pwa/install-button"
import { Github } from 'lucide-react'

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur transition-colors duration-base ease-premium supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/QrYantra.png" alt="QrYantra logo" className="h-9 w-9 rounded-lg object-contain shadow-card" />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-[15px] font-semibold tracking-tight transition-opacity duration-fast group-hover:opacity-80">
                QrYantra
              </span>
              <span className="text-xs text-muted-foreground">Beautiful QR Codes</span>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 text-sm sm:flex">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors duration-fast ease-premium hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Home
          </Link>
          <Link
            href="/generator"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors duration-fast ease-premium hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Generator
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground transition-colors duration-fast ease-premium hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="View source on GitHub"
            title="View source on GitHub"
          >
            <Github className="h-4 w-4" />
            <span>Source</span>
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <InstallButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
