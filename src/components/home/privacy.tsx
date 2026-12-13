"use client"

import { Check, CloudOff, Cookie, ShieldCheck, WifiOff } from "lucide-react"

const PROMISES = [
  "No uploads — your content is encoded on a local canvas.",
  "No accounts, cookies or tracking of what you encode.",
  "Works offline once the app is installed on your device.",
]

const REPORT = [
  { label: "Processing location", value: "Local browser" },
  { label: "Content uploaded", value: "0 bytes" },
  { label: "Account required", value: "None" },
  { label: "Offline capable", value: "Yes" },
]

export default function Privacy() {
  return (
    <section
      className="relative overflow-hidden border-b border-border/70 text-white"
      style={{
        backgroundColor: "hsl(162 24% 6%)",
        backgroundImage:
          "radial-gradient(60% 70% at 85% 8%, hsl(var(--brand) / 0.20), transparent 60%), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "auto, 44px 44px, 44px 44px",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand text-brand-fg">
              <ShieldCheck className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Privacy</p>
          </div>

          <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
            Your QR codes never leave this browser.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            QrYantra has no QR backend. Content is encoded on a local canvas in your tab — there is no request that
            carries your data, because there is nowhere to send it.
          </p>

          <ul className="mt-7 grid gap-3">
            {PROMISES.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4 text-xs text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <CloudOff className="h-3.5 w-3.5" aria-hidden="true" />
              No cloud processing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              No ad cookies
            </span>
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              Offline ready
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-lift backdrop-blur sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
              Local session
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Report</span>
          </div>

          <dl className="divide-y divide-white/10">
            {REPORT.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="text-white/60">{row.label}</dt>
                <dd className="font-mono text-brand">{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-[11px] leading-relaxed text-white/55">
            Verify it yourself: open DevTools → Network while generating. Your content never appears in a request.
          </p>
        </div>
      </div>
    </section>
  )
}
