export default function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="mt-10 border-t border-border/60 py-6 text-xs text-muted-foreground"
      style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
        <p>© {currentYear} QrYantra. All rights reserved.</p>
        <p>Built by <span className="font-medium text-foreground">Shuvadeep Mondal</span></p>
      </div>
    </footer>
  )
}
