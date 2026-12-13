"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function FinalCta() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(55% 70% at 50% 0%, hsl(var(--brand) / 0.16), transparent 70%), linear-gradient(180deg, hsl(var(--brand-tint)), hsl(var(--background)))",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <span className="badge border-brand-line bg-card text-brand-text">Free · private · instant</span>

        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Make your first brand-ready QR code in seconds.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Open the generator, type your link, tune the colours and export — no sign-up, no watermark, nothing sent to
          a server.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/generator"
            className="btn btn-lg group border-transparent bg-brand font-semibold text-brand-fg shadow-[0_18px_36px_-18px_hsl(var(--brand)/0.95)] hover:-translate-y-0.5 hover:bg-brand-hover"
          >
            Generate QR Code
            <ArrowRight
              className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <a href="#features" className="btn btn-lg btn-outline">
            Explore Features
          </a>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Works offline · PNG &amp; SVG export · 100% client-side
        </p>
      </div>
    </section>
  )
}
