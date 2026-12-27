'use client'

import Link from 'next/link'
import { useState } from 'react'

import { verticals, CATEGORIES, type Category } from './lib/catalog'
import { tagline } from './lib/i18n'
import { useLang } from './components/lang-provider'
import { LangSwitcher } from './components/lang-switcher'
import { EcosystemBar } from './components/ecosystem-bar'


export default function HomeClient() {
  const { lang, t } = useLang()
  const [active, setActive] = useState<Category>('All')

  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const filtered = verticals.filter((v) =>
    (active === 'All' || v.category === active) &&
    (!q || `${v.name} ${v.slug} ${v.category} ${v.tagline} ${tagline(lang, v.slug, v.tagline)}`.toLowerCase().includes(q)))

  return (
    <div className="min-h-screen" style={{ background: '#0B1120' }}>
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3"
        style={{ background: 'rgba(11,17,32,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0B1120] text-xs font-bold"
            style={{ background: 'linear-gradient(135deg,#D4AF37,#E6C24A)' }}>S</div>
          <span className="text-white font-semibold tracking-tight whitespace-nowrap">S.C.A.L.A. Sites</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center text-sm font-medium transition-colors"
            style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('nav.platform')}
          </a>
          <Link href="/pricing" className="inline-flex min-h-[44px] items-center text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('nav.pricing')}
          </Link>
          <LangSwitcher />
          <a
            href="https://github.com/Alessandro114/scala-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex min-h-[44px] items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4 fill-white" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="pt-28 pb-10 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-5" style={{ letterSpacing: '-0.03em' }}>
            <span className="block">{t('hero.title1', { n: verticals.length })}</span>
            <span className="block" style={{ color: '#D4AF37' }}>{t('hero.title2')}</span>
          </h1>
          <p className="text-base sm:text-lg mb-8" style={{ color: '#CBD5E1', lineHeight: 1.7 }}>{t('hero.sub')}</p>
          <label htmlFor="tpl-search" className="block text-sm font-semibold text-left mb-2" style={{ color: '#E2E8F0' }}>
            {t('search.placeholder')}
          </label>
          <input
            id="tpl-search"
            type="search"
            value={query}
            maxLength={60}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full min-h-[52px] rounded-xl px-4 text-base text-white outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            style={{ background: '#111827', border: '1px solid #475569' }}
          />
        </div>
      </header>

      {/* ── FILTERS: wrap, so none is hidden off screen ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-2" role="group" aria-label={t('filter.all')}>
        {CATEGORIES.map((cat) => {
          const isActive = active === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(cat)}
              className="min-h-[44px] px-4 rounded-full text-sm font-semibold"
              style={isActive
                ? { background: '#D4AF37', color: '#0B1120', border: '1px solid #D4AF37' }
                : { background: 'transparent', color: '#E2E8F0', border: '1px solid #475569' }}
            >
              {cat === 'All' ? t('filter.all') : t(`cat.${cat}`)}
              <span className="ml-2">{cat === 'All' ? verticals.length : verticals.filter((v) => v.category === cat).length}</span>
            </button>
          )
        })}
      </div>

      {/* ── GRID ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v, i) => (
            <Link
              key={v.slug}
              href={v.slug}
              prefetch={false}
              className="group flex flex-col rounded-2xl overflow-hidden transition-colors hover:border-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              style={{ border: '1px solid #334155', background: '#111827' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/thumbs${v.slug}.webp`} alt="" width={560} height={350} loading={i < 6 ? 'eager' : 'lazy'} className="w-full h-auto" style={{ aspectRatio: '16 / 10', background: v.color }} />
              <span className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#D4AF37' }}>{t(`cat.${v.category}`)}</span>
                <span className="text-lg font-bold text-white mb-1">{v.name}</span>
                <span className="text-sm flex-1" style={{ color: '#CBD5E1' }}>{tagline(lang, v.slug, v.tagline)}</span>
                <span className="text-sm font-semibold mt-4" style={{ color: '#F3DE8A' }}>{t('card.view')} →</span>
              </span>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24" role="status" style={{ color: '#CBD5E1' }}>{t('filter.empty')}</div>
        )}
      </main>

      {/* ── PLATFORM BANNER ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="relative overflow-hidden rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #0B1120 0%, #111827 50%, #0a1628 100%)', border: '1px solid rgba(212,175,55,0.25)' }}>
          <div className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, #D4AF37 0%, transparent 60%)', filter: 'blur(40px)' }} />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#F3DE8A' }}>{t('banner.eyebrow')}</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              {t('banner.title')}
            </h2>
            <p className="text-base max-w-2xl mx-auto mb-8" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
              {t('banner.body')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                style={{ background: '#D4AF37', color: '#0B1120' }}>
                {t('banner.cta1')}
              </a>
              <a href="https://github.com/Alessandro114/scala-sites" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.85)' }}>
                {t('banner.cta2')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t px-6 py-8" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="max-w-6xl mx-auto mb-6"><EcosystemBar /></div>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ color: 'rgba(255,255,255,0.65)' }}>
          <div className="flex flex-wrap items-center gap-4">
            <span>S.C.A.L.A. Sites</span>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <a href="https://github.com/Alessandro114/scala-sites" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center hover:text-white transition-colors">GitHub</a>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <span>{t('footer.licensed')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>{t('footer.builtWith')}</span>
            <span className="font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>Next.js + TypeScript</span>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <span>{t('footer.poweredBy')}</span>
            <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
              className="font-medium hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}>
              S.C.A.L.A.
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
