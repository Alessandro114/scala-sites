import type { Metadata } from 'next'
import { LangProvider } from './components/lang-provider'
import { SiteChrome } from './components/site-chrome'
import { ContrastFix } from './components/contrast-fix'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://sites.get-scala.com'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  title: {
    template: '%s | SCALA Sites',
    default: 'SCALA Sites — 99 Industry Website Templates, Open Source',
  },
  description:
    '99 production-ready, industry-optimized website templates. Restaurant, hotel, clinic, gym, law firm, farm shop, vineyard, art gallery and more. Free, open source, built with Next.js + TypeScript.',
  keywords: [
    'website templates',
    'next.js templates',
    'industry templates',
    'restaurant website',
    'hotel website',
    'open source',
    'S.C.A.L.A.',
    'vertical SaaS',
    'business website',
    '99 templates',
    'farm shop website',
    'vineyard website',
    'art gallery website',
    'church website',
    'nonprofit website',
  ],
  authors: [{ name: 'S.C.A.L.A.', url: 'https://get-scala.com' }],
  openGraph: {
    title: 'SCALA Sites — 99 Industry Website Templates',
    description:
      '99 production-ready website templates for every industry. Restaurant, hotel, clinic, gym, law firm, vineyard, art gallery and more. Free & open source.',
    url: 'https://sites.get-scala.com',
    siteName: 'SCALA Sites',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SCALA Sites — 99 Industry Website Templates',
    description:
      '99 production-ready website templates for every industry. Free & open source.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LangProvider>{children}</LangProvider>
        <ContrastFix />
        <SiteChrome />
      </body>
    </html>
  )
}
