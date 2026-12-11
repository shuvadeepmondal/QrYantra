import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import SwRegister from '@/components/pwa/sw-register'
import './globals.css'

export const metadata: Metadata = {
  title: 'QrYantra - Beautiful QR Code Generator',
  description: 'Create beautiful, customizable QR codes with QrYantra.',
  icons: {
    icon: '/QrYantra.png',
    shortcut: '/QrYantra.png',
    apple: '/QrYantra.png',
  },
  appleWebApp: {
    capable: true,
    title: 'QrYantra',
    statusBarStyle: 'default',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <SwRegister />
        <Analytics />
      </body>
    </html>
  )
}
