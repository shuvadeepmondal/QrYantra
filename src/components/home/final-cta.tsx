"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-texture absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="eyebrow">Free · private · instant</p>

        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Make your first brand&#8209;ready QR code in seconds.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Open the generator, type your link, tune the colours and export — no sign-up, no watermark, nothing sent
          to a server.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/generator"
            className="btn btn-lg btn-primary group font-semibold shadow-[0_12px_28px_-18px_hsl(var(--primary)/0.9)] hover:-translate-y-0.5"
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

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Works offline · PNG &amp; SVG export · 100% client-side
        </p>
      </div>
    </section>
  )
}
