"use client"

type Cell = {
  index: string
  title: string
  copy: string
  spanClass: string
  figure?: "colours" | "logo"
}

const CELLS: Cell[] = [
  {
    index: "01",
    title: "Custom QR colours",
    copy: "Set any foreground and background hex — match your brand, or keep the classic high-contrast look.",
    spanClass: "sm:col-span-2 lg:col-span-3",
    figure: "colours",
  },
  {
    index: "02",
    title: "Centre logo support",
    copy: "Place your mark in the middle with adjustable size and corner radius, backed by high error correction.",
    spanClass: "sm:col-span-2 lg:col-span-3",
    figure: "logo",
  },
  {
    index: "03",
    title: "PNG and SVG downloads",
    copy: "Export a raster PNG for screens and a scalable SVG for print — both produced on your device.",
    spanClass: "lg:col-span-2",
  },
  {
    index: "04",
    title: "Real-time QR preview",
    copy: "Every change redraws the canvas instantly, so you always scan exactly what you are about to export.",
    spanClass: "lg:col-span-2",
  },
  {
    index: "05",
    title: "Privacy-focused generation",
    copy: "Codes are built locally in your browser with canvas. No uploads, no accounts, no server-side storage.",
    spanClass: "sm:col-span-2 lg:col-span-2",
  },
]

const SWATCHES = ["#0A7C5A", "#00E599", "#0C1311", "#FFFFFF"]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-28 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Features</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything a good QR code needs — nothing it doesn&apos;t.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Five capabilities, one screen. No plugin store, no export limits, no waiting on a render queue.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-6">
          {CELLS.map((cell) => (
            <div
              key={cell.index}
              className={`flex flex-col bg-card p-6 transition-colors duration-fast ease-premium hover:bg-muted/40 ${cell.spanClass}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">{cell.index}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-3 text-base font-semibold">{cell.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cell.copy}</p>

              {cell.figure === "colours" && (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-hidden="true">
                  {SWATCHES.map((color) => (
                    <div key={color}>
                      <div
                        className="h-12 rounded-md border border-border"
                        style={{ backgroundColor: color }}
                      />
                      <p className="mt-1.5 font-mono text-[10px] tracking-wide text-muted-foreground">{color}</p>
                    </div>
                  ))}
                </div>
              )}

              {cell.figure === "logo" && (
                <div className="mt-5 flex items-center gap-4" aria-hidden="true">
                  <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0 text-foreground">
                    <g fill="currentColor">
                      <rect x="5" y="5" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                      <rect x="12" y="12" width="10" height="10" rx="2" />
                      <rect x="71" y="5" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                      <rect x="78" y="12" width="10" height="10" rx="2" />
                      <rect x="5" y="71" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                      <rect x="12" y="78" width="10" height="10" rx="2" />
                      <rect x="36" y="8" width="6" height="6" rx="1" />
                      <rect x="48" y="8" width="6" height="6" rx="1" />
                      <rect x="60" y="20" width="6" height="6" rx="1" />
                      <rect x="8" y="36" width="6" height="6" rx="1" />
                      <rect x="20" y="48" width="6" height="6" rx="1" />
                      <rect x="8" y="60" width="6" height="6" rx="1" />
                      <rect x="36" y="36" width="6" height="6" rx="1" />
                      <rect x="60" y="36" width="6" height="6" rx="1" />
                      <rect x="36" y="60" width="6" height="6" rx="1" />
                      <rect x="60" y="60" width="6" height="6" rx="1" />
                      <rect x="88" y="36" width="6" height="6" rx="1" />
                      <rect x="88" y="60" width="6" height="6" rx="1" />
                      <rect x="36" y="88" width="6" height="6" rx="1" />
                      <rect x="60" y="88" width="6" height="6" rx="1" />
                      <rect x="88" y="88" width="6" height="6" rx="1" />
                    </g>
                    <rect x="33" y="33" width="34" height="34" rx="6" fill="hsl(var(--card))" />
                    <rect x="40" y="40" width="20" height="20" rx="4" fill="hsl(var(--brand))" />
                  </svg>
                  <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                    High ECC
                    <br />
                    keeps the
                    <br />
                    centre free
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
