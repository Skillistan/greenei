import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'GreenEI Foundation | Inspire Action Today for a Sustainable Tomorrow',
  description:
    'GreenEI - Green Environment Impact Foundation. A purpose-driven non-profit advancing climate action, environmental education, youth empowerment, conservation, and sustainable development.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/images/greenei-icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/images/greenei-icon.svg',
  },
}

export const viewport = {
  themeColor: '#14532D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
