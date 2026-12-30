'use client'

import { useLang } from './lang-provider'

// Product names are brand names: intentionally not translated.
const PRODUCTS = [
  { name: 'S.C.A.L.A.', href: 'https://get-scala.com' },
  { name: 'App', href: 'https://app.get-scala.com' },
  { name: 'Score', href: 'https://score.get-scala.com' },
  { name: 'Outbound', href: 'https://outbound.get-scala.com' },
  { name: 'Analyze', href: 'https://analyze.get-scala.com' },
  { name: 'Book', href: 'https://book.get-scala.com' },
  { name: 'Academy', href: 'https://academy.get-scala.com' },
]

export function EcosystemBar() {
  const { t } = useLang()
  return (
    <nav aria-label={t('eco.title')} className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-items-start gap-x-4 gap-y-1 text-sm">
      <span className="col-span-3" style={{ color: '#CBD5E1' }}>{t('eco.title')}</span>
      {PRODUCTS.map((p) => (
        <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-medium hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {p.name}
        </a>
      ))}
      <a href="https://get-scala.com/en/privacy" className="inline-flex min-h-[44px] min-w-[44px] justify-center items-center font-medium underline" style={{ color: 'rgba(255,255,255,0.7)' }}>{t('eco.privacy')}</a>
      <a href="https://get-scala.com/en/terms" className="inline-flex min-h-[44px] min-w-[44px] justify-center items-center font-medium underline" style={{ color: 'rgba(255,255,255,0.7)' }}>{t('eco.terms')}</a>
    </nav>
  )
}
