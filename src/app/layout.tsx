import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 3,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#3B82F6',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://paper-swipe.app'),
  title: 'Paper Swipe - 学术探探',
  description: '高效发现论文的新方式 - 像刷社交媒体一样刷论文',
  keywords: ['论文', '学术', '研究', 'Paper', 'Academic', 'Research'],
  authors: [{ name: 'Paper Swipe Team' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Paper Swipe'
  },
  openGraph: {
    title: 'Paper Swipe - 学术探探',
    description: '高效发现论文的新方式',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} bg-gradient-to-br from-slate-50 to-blue-50 min-h-dvh`}>
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  )
}