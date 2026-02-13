import React from "react"
import type { Metadata, Viewport } from 'next'
import { Noto_Serif_SC, Noto_Sans_SC } from 'next/font/google'

import './globals.css'

const notoSans = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '700'],
})

const notoSerif = Noto_Serif_SC({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '600', '700'],
})

export const metadata: Metadata = {
  title: 'C-R-E-A-D | 失恋/复合理性评估系统',
  description: '基于心理学的五维度理性评估，帮助你做出清醒的感情决策。',
}

export const viewport: Viewport = {
  themeColor: '#FDFBF7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSans.variable} ${notoSerif.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
