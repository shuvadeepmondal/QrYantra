"use client"

import { useEffect, useState } from "react"
import * as QRCode from "qrcode"
import { Check, Download, ImageDown, Palette, ScanLine, Stamp, Type } from "lucide-react"

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: "Custom colours",
    copy: "Set any foreground and background hex — brand tones, high contrast, or full colour.",
  },
  {
    icon: Stamp,
    title: "Centre logo",
    copy: "Drop your mark into the middle with adjustable size and corner radius.",
  },
  {
    icon: Download,
    title: "PNG & SVG export",
    copy: "Raster for screens, vector for print — both downloaded straight from the browser.",
  },
  {
    icon: ScanLine,
    title: "Real-time preview",
    copy: "Every tweak redraws the canvas instantly, so what you see is what you scan.",
  },
]

export default function Showcase() {
  return (
    <section id="product" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-text">Product showcase</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            One clean interface for every QR you ship.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Content, colours, branding and export live side by side — with the preview always in view. Here is the
            generator, exactly as it appears at <span className="font-medium text-foreground">/generator</span>.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-soft">
          <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </span>
            <span className="flex-1 truncate rounded-md border border-border bg-background px-3 py-1 text-center text-xs text-muted-foreground">
              qr-yantra.vercel.app/generator
            </span>
          </div>

          <div className="grid lg:grid-cols-2">
            <div aria-hidden="true" className="border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Controls</p>

              <div className="mt-4 grid gap-4">
                <div>
                  <span className="text-xs font-medium">Content</span>
                  <div className="mt-1.5 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
                    https://your-brand.com/menu
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium">Colours</span>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="flex -space-x-1.5">
                      {["#0A7C5A", "#111827", "#F7F5F0", "#00E599"].map((color) => (
                        <span
                          key={color}
                          className="h-7 w-7 rounded-md border border-border shadow-card"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </span>
                    <span className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      #0A7C5A
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium">Branding</span>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-muted-foreground">
                      <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
                      logo.png
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-muted-foreground">
                      <Type className="h-3.5 w-3.5" aria-hidden="true" />
                      Radius 12px
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium">Size &amp; margin</span>
                  <div className="mt-2 grid gap-2.5">
                    {[
                      { label: "Size", value: "512 px", fill: "62%" },
                      { label: "Margin", value: "4 modules", fill: "34%" },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between text-[11px] text-muted-foreground">
                          <span>{row.label}</span>
                          <span className="tabular-nums">{row.value}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-brand" style={{ width: row.fill }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium">Error correction</span>
                  <div className="mt-1.5 flex gap-1.5">
                    {["L", "M", "Q", "H"].map((level) => (
                      <span
                        key={level}
                        className={`grid h-8 w-8 place-items-center rounded-md border text-xs font-medium ${
                          level === "H"
                            ? "border-brand-line bg-brand-tint text-brand-text"
                            : "border-border bg-background text-muted-foreground"
                        }`}
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand" aria-hidden="true" />
                  Live preview
                </span>
                <span className="badge">High ECC · logo</span>
              </div>

              <div className="mt-4 grid place-items-center rounded-lg border border-border bg-white p-5 sm:p-6">
                <ShowcaseQR />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="badge">
                  <ImageDown className="h-3.5 w-3.5" aria-hidden="true" />
                  PNG
                </span>
                <span className="badge">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  SVG
                </span>
                <span className="badge">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy to clipboard
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-tint text-brand-text">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShowcaseQR() {
  const [src, setSrc] = useState("")

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const canvas = document.createElement("canvas")
        await QRCode.toCanvas(canvas, "https://qr-yantra.vercel.app", {
          width: 512,
          margin: 2,
          errorCorrectionLevel: "H",
          color: { dark: "#0A7C5A", light: "#FFFFFF" },
        })

        const logo = await loadImage("/QrYantra.png")
        const ctx = canvas.getContext("2d")
        if (ctx) {
          const cw = canvas.width
          const size = Math.round(cw * 0.24)
          const x = Math.round((cw - size) / 2)
          const pad = Math.round(size * 0.14)
          ctx.fillStyle = "#ffffff"
          roundRect(ctx, x - pad, x - pad, size + pad * 2, size + pad * 2, 14)
          ctx.fill()
          ctx.save()
          roundRect(ctx, x, x, size, size, 10)
          ctx.clip()
          ctx.drawImage(logo, x, x, size, size)
          ctx.restore()
        }

        if (!cancelled) setSrc(canvas.toDataURL("image/png"))
      } catch (e) {
        console.error(e)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (!src) {
    return <div className="aspect-square w-full max-w-[240px] animate-pulse rounded-md bg-muted" aria-hidden="true" />
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="QR code generated locally by QrYantra with a mint colour scheme and centre logo"
      className="aspect-square w-full max-w-[240px]"
    />
  )
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}
