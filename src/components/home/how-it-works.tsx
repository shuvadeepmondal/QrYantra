"use client"

const STEPS = [
  {
    title: "Enter content",
    copy: "Paste a URL, plain text, Wi-Fi credentials or a contact detail into the content field.",
  },
  {
    title: "Customize your QR code",
    copy: "Choose colours, size, margin and error correction, then centre your logo for on-brand results.",
  },
  {
    title: "Download and use it",
    copy: "Save a crisp PNG for screens or a scalable SVG for print — ready to publish anywhere.",
  },
]

export default function HowItWorks() {
  return (
    <section className="border-b border-border/70 bg-surface-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-text">How it works</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            From idea to shareable code in three steps.
          </h2>
        </div>

        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand text-base font-bold text-brand-fg shadow-[0_10px_24px_-16px_hsl(var(--brand)/0.9)]">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && (
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-border md:block" />
                )}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
