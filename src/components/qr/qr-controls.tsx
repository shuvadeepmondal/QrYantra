"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useQR, type QRSettings } from "@/contexts/qr-context"
import { Trash2, Upload, RotateCcw } from "lucide-react"

const FOREGROUND_PRESETS = ["#0C1311", "#111827", "#0A7C5A", "#00E599", "#FFFFFF"]
const BACKGROUND_PRESETS = ["#FFFFFF", "#F1F5F3", "#00E599", "#0C1311", "#111827"]

export default function QRControls() {
  const { settings, setSettings, reset, hydrated } = useQR()
  const fileRef = useRef<HTMLInputElement>(null)
  const [tempText, setTempText] = useState(settings.text)

  // Adopt persisted text once, after the provider restores it post-hydration.
  // Runs only when `hydrated` flips, so `reset` keeps its existing behavior.
  useEffect(() => {
    if (hydrated) setTempText(settings.text)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated])

  // Debounce text updates for smoother typing
  useDebouncedEffect(() => {
    setSettings((s) => (s.text === tempText ? s : { ...s, text: tempText }))
  }, 250)

  const fileName = useMemo(() => settings.logoFile?.name ?? "", [settings.logoFile])

  return (
    <form className="grid gap-7" aria-label="QR configuration" onSubmit={(e) => e.preventDefault()}>
      <Group index="01" title="Content">
        <div className="grid gap-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="qr-text" className="text-xs font-medium">
              Text or URL
            </label>
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground" aria-hidden="true">
              {tempText.length} chars
            </span>
          </div>
          <textarea
            id="qr-text"
            className="textarea min-h-32"
            placeholder="Enter text or URL to encode..."
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
            spellCheck={false}
          />
          <p className="hint">
            Keep content concise for the best scan reliability — URLs, plain text, Wi-Fi details and contacts all
            encode locally.
          </p>
        </div>
      </Group>

      <Group index="02" title="Appearance">
        <div className="grid gap-5 sm:grid-cols-2">
          <ColorField
            id="dark"
            label="Foreground"
            value={settings.colorDark}
            onChange={(val) => setSettings((s) => ({ ...s, colorDark: normalizeHex(val) }))}
            presets={FOREGROUND_PRESETS}
          />
          <ColorField
            id="light"
            label="Background"
            value={settings.colorLight}
            onChange={(val) => setSettings((s) => ({ ...s, colorLight: normalizeHex(val) }))}
            presets={BACKGROUND_PRESETS}
          />
        </div>
        <p className="hint">Dark modules on a light background scan most reliably.</p>
      </Group>

      <Group index="03" title="Output">
        <div className="grid gap-4 sm:grid-cols-2">
          <RangeRow
            id="size"
            label="Size"
            min={128}
            max={1024}
            step={32}
            value={settings.size}
            onChange={(v) => setSettings((s) => ({ ...s, size: v }))}
            suffix="px"
          />
          <RangeRow
            id="margin"
            label="Margin"
            min={0}
            max={12}
            step={1}
            value={settings.margin}
            onChange={(v) => setSettings((s) => ({ ...s, margin: v }))}
            suffix="modules"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="ecc" className="text-xs font-medium">
            Error correction
          </label>
          <select
            id="ecc"
            className="input select"
            value={settings.ecc}
            onChange={(e) => setSettings((s) => ({ ...s, ecc: e.target.value as QRSettings["ecc"] }))}
          >
            <option value="L">L (Low)</option>
            <option value="M">M (Medium)</option>
            <option value="Q">Q (Quartile)</option>
            <option value="H">H (High)</option>
          </select>
          <p className="hint">Higher levels keep the code scannable through logos and print damage.</p>
        </div>
      </Group>

      <Group index="04" title="Branding">
        <div className="grid gap-2">
          <p className="text-xs font-medium">Centre logo</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              id="logo"
              type="file"
              accept="image/png, image/jpeg, image/webp, image/svg+xml"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                setSettings((s) => ({ ...s, logoFile: file ?? null }))
              }}
            />
            <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-outline">
              <Upload className="h-4 w-4" />
              Upload Logo
            </button>
            {settings.logoFile && (
              <button
                type="button"
                onClick={() => {
                  if (fileRef.current) fileRef.current.value = ""
                  setSettings((s) => ({ ...s, logoFile: null }))
                }}
                className="btn btn-outline"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            )}
          </div>
          <p className="hint line-clamp-1" aria-live="polite">
            {fileName || "PNG, JPG, WEBP or SVG — a few MBs max."}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <RangeRow
            id="logo-scale"
            label="Logo size"
            min={0.1}
            max={0.35}
            step={0.01}
            value={settings.logoScale}
            onChange={(v) => setSettings((s) => ({ ...s, logoScale: v }))}
            format={(v) => `${Math.round(v * 100)}%`}
          />
          <RangeRow
            id="logo-radius"
            label="Logo radius"
            min={0}
            max={24}
            step={1}
            value={settings.logoRadius}
            onChange={(v) => setSettings((s) => ({ ...s, logoRadius: v }))}
            suffix="px"
          />
        </div>
        <p className="hint">Use Q or H error correction so the centre logo stays scannable.</p>
      </Group>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="hint">Settings are stored on this device only.</p>
        <button type="button" onClick={reset} className="btn btn-outline btn-sm">
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>
    </form>
  )
}

function Group({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-brand-text">{index}</span>
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>
      {children}
    </section>
  )
}

function RangeRow({
  id,
  label,
  min,
  max,
  step,
  value,
  onChange,
  suffix,
  format,
}: {
  id: string
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  suffix?: string
  format?: (v: number) => string
}) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-xs font-medium">
          {label}
        </label>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {format ? format(value) : value}
          {suffix ? ` ${suffix}` : ""}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range"
      />
    </div>
  )
}

function ColorField({
  id,
  label,
  value,
  onChange,
  presets,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  presets: string[]
}) {
  const normalized = value.trim().toLowerCase()
  return (
    <div className="grid gap-2">
      <label htmlFor={`${id}-hex`} className="text-xs font-medium">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          className="color-picker"
          value={toPickerValue(value)}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} colour picker`}
        />
        <input
          id={`${id}-hex`}
          type="text"
          className="input font-mono"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          aria-label={`${label} hex value`}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-muted-foreground">Presets</span>
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            className="swatch"
            style={{ backgroundColor: preset }}
            aria-label={`Set ${label} to ${preset}`}
            aria-pressed={normalized === preset.toLowerCase()}
            onClick={() => onChange(preset)}
          />
        ))}
      </div>
    </div>
  )
}

function toPickerValue(v: string) {
  const s = v.trim()
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : "#000000"
}

function normalizeHex(v: string) {
  const s = v.trim()
  if (!s.startsWith("#")) return `#${s}`
  return s
}

function useDebouncedEffect(effect: () => void, delay: number) {
  useEffect(() => {
    const timeout = window.setTimeout(effect, delay)
    return () => window.clearTimeout(timeout)
  })
}
