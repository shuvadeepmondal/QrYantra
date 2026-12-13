"use client"

import { Download, Palette, ScanLine, ShieldCheck, Stamp } from "lucide-react"

type Feature = {
  icon: typeof Palette
  title: string
  copy: string
  cellClass: string
  spanClass?: string
}

const FEATURES: Feature[] = [
  {
    icon: Palette,
    title: "Custom QR colours",
    copy: "Set any foreground and background hex — match your brand, or keep the classic high-contrast look.",
    cellClass: "border-b sm:border-r",
    spanClass: "lg:col-span-2",
  },
  {
    icon: Stamp,
    title: "Centre logo support",
    copy: "Place your mark in the middle with adjustable size and corner radius, backed by high error correction.",
    cellClass: "border-b lg:border-r",
    spanClass: "lg:col-span-2",
  },
  {
    icon: Download,
    title: "PNG and SVG downloads",
    copy: "Export a raster PNG for screens and a scalable SVG for print — both produced on your device.",
    cellClass: "border-b sm:border-r lg:border-r-0",
    spanClass: "lg:col-span-2",
  },
  {
    icon: ScanLine,
    title: "Real-time QR preview",
    copy: "Every change redraws the canvas instantly, so you always scan exactly what you are about to export.",
    cellClass: "border-b lg:border-b-0 lg:border-r",
    spanClass: "lg:col-span-3",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-focused generation",
    copy: "Codes are built locally in your browser with canvas. No uploads, no accounts, no server-side storage of your content.",
    cellClass: "",
    spanClass: "sm:col-span-2 lg:col-span-3",
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-text">Features</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything a good QR code needs — nothing it doesn&apos;t.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Five capabilities, one screen. No plugin store, no export limits, no waiting on a render queue.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid sm:grid-cols-2 lg:grid-cols-6">
            {FEATURES.map(({ icon: Icon, title, copy, cellClass, spanClass }) => (
              <div
                key={title}
                className={`group p-6 transition-colors duration-fast ease-premium hover:bg-muted/50 ${cellClass} ${spanClass ?? ""}`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-tint text-brand-text transition-transform duration-fast ease-premium group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
