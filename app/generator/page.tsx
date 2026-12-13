"use client"

import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import { QRProvider } from "@/contexts/qr-context"
import { useBodyBgSync } from "@/hooks/use-body-bg-sync"
import QRControls from "@/components/qr/qr-controls"
import QRPreview from "@/components/qr/qr-preview"
import { Check } from "lucide-react"

const NOTES = [
  "PNG export composites a centre logo overlay when one is uploaded.",
  "SVG export stays pure vector and excludes the logo overlay.",
  "Raise error correction to Q or H whenever a logo is present.",
]

const REPORT = [
  { label: "Processing location", value: "Local browser" },
  { label: "Content uploaded", value: "0 bytes" },
  { label: "Account required", value: "None" },
  { label: "Offline capable", value: "Yes" },
]

export default function GeneratorPage() {
  useBodyBgSync(".forest")

  return (
    <QRProvider>
      <div className="forest min-h-screen bg-background text-foreground transition-colors duration-300">
        <SiteHeader />

        <main>
          <section className="grid-texture border-b border-border">
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-9 sm:px-6 sm:py-11 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-xl">
                <p className="eyebrow">Generator</p>
                <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Tune every detail, export when it looks right.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Configure content, colours, output and branding while a live, scan-accurate preview redraws with
                  every change. Everything is encoded in this browser.
                </p>
              </div>
              <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Local canvas · PNG · SVG · No uploads
              </p>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_460px]">
              <section className="rounded-xl border border-border bg-card shadow-card">
                <header className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                  <h2 className="text-sm font-medium">Configuration</h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    01 — 04
                  </span>
                </header>
                <div className="p-5 sm:p-6">
                  <QRControls />
                </div>
              </section>

              <section className="rounded-xl border border-border bg-card shadow-card lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
                <header className="sticky top-0 flex items-center justify-between gap-4 border-b border-border bg-card px-5 py-4 sm:px-6">
                  <h2 className="flex items-center gap-2 text-sm font-medium">
                    <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                    Live preview
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    PNG · SVG
                  </span>
                </header>
                <div className="p-5 sm:p-6">
                  <QRPreview />
                </div>
              </section>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <h2 className="eyebrow">Export notes</h2>
                <ul className="mt-4 grid gap-3">
                  {NOTES.map((note) => (
                    <li key={note} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-text" strokeWidth={2.5} aria-hidden="true" />
                      {note}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                    Local session
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Report
                  </span>
                </div>
                <dl className="divide-y divide-border">
                  {REPORT.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <dt className="text-muted-foreground">{row.label}</dt>
                      <dd className="font-mono text-brand-text">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    </QRProvider>
  )
}
