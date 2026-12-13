"use client"

import { useEffect, useState } from "react"
import * as QRCode from "qrcode"

const DETAILS: { label: string; value: React.ReactNode }[] = [
  { label: "Content", value: <span className="truncate">https://qr-yantra.vercel.app</span> },
  {
    label: "Colours",
    value: (
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-sm border border-border" style={{ backgroundColor: "#0A7C5A" }} />
          <span>#0A7C5A</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-sm border border-border" style={{ backgroundColor: "#FFFFFF" }} />
          <span>#FFFFFF</span>
        </span>
      </span>
    ),
  },
  { label: "Centre logo", value: "QrYantra.png" },
  { label: "Error correction", value: "H · high" },
  { label: "Export", value: "PNG · SVG" },
  { label: "Processing", value: "Local canvas" },
]

export default function Showcase() {
  return (
    <section id="product" className="scroll-mt-28 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Product showcase</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            One clean interface for every QR you ship.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Content, colours, branding and export sit side by side, with the preview always in view. This panel
            shows a real code — encoded in your browser, exactly as{" "}
            <span className="font-medium text-foreground">/generator</span> produces it.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-2">
          <div className="bg-card p-5 sm:p-6">
            <p className="eyebrow">Specification</p>
            <dl className="mt-4 divide-y divide-border">
              {DETAILS.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
                  <dd className="min-w-0 truncate text-right font-mono text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                Live preview
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">ECC H</span>
            </div>

            <div className="mt-4 grid place-items-center rounded-lg border border-border bg-white p-5 sm:p-6">
              <ShowcaseQR />
            </div>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              PNG · SVG · Clipboard
            </p>
          </div>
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
    return <div className="aspect-square w-full max-w-[240px] rounded-md bg-muted" aria-hidden="true" />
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
