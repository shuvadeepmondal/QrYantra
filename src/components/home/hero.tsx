"use client"

import Link from "next/link"
import { ArrowRight, Check, ShieldCheck, Stamp } from "lucide-react"

const TRUST = ["No sign-up", "PNG & SVG export", "Works offline"]

const SWATCHES = ["#00E599", "#07C692", "#111827", "#F7F5F0"]

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(65% 60% at 90% -5%, hsl(var(--brand) / 0.20), transparent 60%), radial-gradient(45% 55% at -5% 100%, hsl(var(--brand) / 0.10), transparent 65%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <span className="badge border-brand-line bg-brand-tint text-brand-text">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Generated in your browser · nothing is uploaded
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl sm:leading-[1.06]">
            Create QR codes that{" "}
            <span className="border-b-4 border-brand/60 pb-0.5 text-brand-text">look like your brand</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick your colours, drop in a centre logo, and export crisp PNG or SVG files — every preview rendered
            live, on your device, before you download.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-text" strokeWidth={2.5} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2rem] bg-brand/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-4 -rotate-2 rounded-2xl border border-border bg-card/80 shadow-soft"
          />

          <figure className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
            <div className="flex items-center justify-between border-b border-border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                Live preview
              </span>
              <span>PNG · SVG</span>
            </div>

            <div className="relative aspect-square bg-[#0B0F14]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/stylized-qr-code.png"
                alt="Stylized mint QR code preview generated with QrYantra"
                className="h-full w-full object-cover"
              />

              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                0 bytes sent
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                <Stamp className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Centre logo
              </span>
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
              <span className="flex items-center gap-2">
                <span className="flex -space-x-1.5" aria-hidden="true">
                  {SWATCHES.map((color) => (
                    <span
                      key={color}
                      className="h-5 w-5 rounded-full border border-border shadow-card"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="text-xs font-medium text-muted-foreground">Custom colours</span>
              </span>
              <span className="badge">Logo ready</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
