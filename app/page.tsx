"use client"

import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import { QRProvider } from "@/contexts/qr-context"
import { useBodyBgSync } from "@/hooks/use-body-bg-sync"
import Hero from "@/components/home/hero"
import Showcase from "@/components/home/showcase"
import Features from "@/components/home/features"
import HowItWorks from "@/components/home/how-it-works"
import Privacy from "@/components/home/privacy"
import FinalCta from "@/components/home/final-cta"

export default function Page() {
  useBodyBgSync(".forest")

  return (
    <QRProvider>
      <div className="forest min-h-screen bg-background text-foreground transition-colors duration-300">
        <SiteHeader />

        <main>
          <Hero />
          <Showcase />
          <Features />
          <HowItWorks />
          <Privacy />
          <FinalCta />
        </main>

        <SiteFooter />
      </div>
    </QRProvider>
  )
}
