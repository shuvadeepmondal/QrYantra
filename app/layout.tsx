import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import SwRegister from '@/components/pwa/sw-register'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  fallback: ['system-ui', 'Segoe UI', 'sans-serif'],
})

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
  fallback: ['system-ui', 'Segoe UI', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://qr-yantra.vercel.app'),
  applicationName: 'QrYantra',
  title: {
    default: 'QrYantra - Craft QR Codes Your Way',
    template: '%s | QrYantra',
  },
  description: 'Turn links, text, and ideas into distinctive QR codes with live previews, custom colors, and branded logos.',
  keywords: ['QR code generator', 'custom QR codes', 'free QR code', 'QR code maker', 'QrYantra'],
  authors: [{ name: 'Shuvadeep Mondal' }],
  creator: 'Shuvadeep Mondal',
  publisher: 'Shuvadeep Mondal',
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'QrYantra',
    title: 'QrYantra - Craft QR Codes Your Way',
    description: 'Turn links, text, and ideas into distinctive QR codes with live previews, custom colors, and branded logos.',
    images: [
      {
        url: '/QrYantra.png',
        width: 512,
        height: 512,
        alt: 'QrYantra',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'QrYantra - Craft QR Codes Your Way',
    description: 'Turn links, text, and ideas into distinctive QR codes with live previews, custom colors, and branded logos.',
    images: ['/QrYantra.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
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
    { media: '(prefers-color-scheme: light)', color: '#F1F5F3' },
    { media: '(prefers-color-scheme: dark)', color: '#0C1311' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${GeistMono.variable}`}>
      <body>
        {children}
        <SwRegister />
        <Analytics />
      </body>
    </html>
  )
}
