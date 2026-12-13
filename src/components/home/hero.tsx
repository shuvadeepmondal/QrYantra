"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

const FACTS = ["No sign-up", "PNG & SVG export", "Works offline"]

const SWATCHES = ["#00E599", "#07C692", "#0A7C5A", "#0C1311"]

export default function Hero() {
  return (
    <section className="grid-texture relative border-b border-border">
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow">Client-side QR studio</p>

          <h1 className="mt-5 text-[2rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl sm:leading-[1.12] lg:text-[2.75rem]">
            Create QR codes that{" "}
            <span className="border-b-2 border-brand-line pb-0.5 text-brand-text">look like your brand</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick your colours, drop in a centre logo, and export crisp PNG or SVG files — every preview rendered
            live, on your device, before you download.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {FACTS.join(" · ")}
          </p>
        </div>

        <div className="hero-qr-stage relative mx-auto w-full max-w-[420px] lg:max-w-[460px]">
          <figure className="hero-qr-card overflow-hidden rounded-xl border border-border bg-card shadow-soft">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="eyebrow">Live preview</span>
              <span className="font-mono text-[11px] text-muted-foreground">PNG · SVG</span>
            </div>

            <div className="hero-qr-art relative aspect-square bg-[#0B0F14]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/stylized-qr-code.png"
                alt="Stylized mint QR code preview generated with QrYantra"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3.5">
              <span className="flex items-center gap-2.5">
                <span className="flex -space-x-1.5" aria-hidden="true">
                  {SWATCHES.map((color) => (
                    <span
                      key={color}
                      className="h-4 w-4 rounded-sm border border-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  Custom colours
                </span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-text">Centre logo</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
