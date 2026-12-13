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
    { media: '(prefers-color-scheme: light)', color: '#F7F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#181713' },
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
