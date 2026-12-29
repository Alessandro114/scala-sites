'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { featured } from './lib/catalog'
import { tagline } from './lib/i18n'
import { useLang } from './components/lang-provider'
import { LangSwitcher } from './components/lang-switcher'
import { EcosystemBar } from './components/ecosystem-bar'

// Testo alternativo della foto in testa (giro7/web/NOTE.md).
const HERO_ALT: Record<string, string> = {
  en: 'Hands on a laptop in a bakery, showing the S.C.A.L.A. Sites website templates',
  it: 'Mani su un portatile in un panificio, con i modelli di sito di S.C.A.L.A. Sites',
  es: 'Manos sobre un portátil en una panadería, con las plantillas web de S.C.A.L.A. Sites',
  pt: 'Mãos num portátil numa padaria, com os modelos de site do S.C.A.L.A. Sites',
  de: 'Hände an einem Laptop in einer Bäckerei mit den Website-Vorlagen von S.C.A.L.A. Sites',
  fr: 'Des mains sur un ordinateur portable dans une boulangerie, affichant les modèles de site S.C.A.L.A. Sites',
}


export default function HomeClient() {
  const { lang, t } = useLang()
  // passata la testa, l'azione principale resta sempre a portata
  const [past, setPast] = useState(false)
  useEffect(() => {
    const on = () => setPast(window.scrollY > 520)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="min-h-screen" style={{ background: '#0B1120' }}>
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3"
        style={{ background: 'rgba(11,17,32,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0B1120] text-xs font-bold"
            style={{ background: 'linear-gradient(135deg,#D4AF37,#E6C24A)' }}>S</div>
          <span className="text-white text-sm min-[420px]:text-base font-semibold tracking-tight whitespace-nowrap">S.C.A.L.A. Sites</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center text-sm font-medium transition-colors"
            style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('nav.platform')}
          </a>
          <Link href="/pricing" className="inline-flex min-h-[44px] min-w-[44px] justify-center items-center text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('nav.pricing')}
          </Link>
          <LangSwitcher />
          {past && (
            <a href={`/editor?lang=${lang}`} className="hidden sm:inline-flex min-h-[44px] items-center px-4 rounded-lg text-sm font-semibold"
              style={{ background: '#D4AF37', color: '#0B1120' }}>
              {t('hero.create')}
            </a>
          )}
        </div>
      </nav>

      {past && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 px-4 py-2" style={{ background: '#0B1120', borderTop: '1px solid #334155' }}>
          <a href={`/editor?lang=${lang}`} className="flex min-h-[44px] items-center justify-center rounded-xl text-sm font-semibold"
            style={{ background: '#D4AF37', color: '#0B1120' }}>
            {t('hero.create')}
          </a>
        </div>
      )}

      {/* ── HERO ── */}
      <header className="pt-24 pb-2 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-5" style={{ letterSpacing: '-0.03em' }}>
            <span className="block">{t('hero.title1')}</span>
            <span className="block" style={{ color: '#D4AF37' }}>{t('hero.title2')}</span>
          </h1>
          <p className="text-base sm:text-lg mb-2" style={{ color: '#CBD5E1', lineHeight: 1.7 }}>{t('hero.sub')}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <a href={`/editor?lang=${lang}`} className="inline-flex min-h-[44px] items-center px-6 py-3 rounded-xl text-sm font-semibold"
              style={{ background: '#D4AF37', color: '#0B1120' }}>
              {t('hero.create')}
            </a>
            <a href="#demo" className="inline-flex min-h-[44px] items-center px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ border: '1px solid #64748b' }}>
              {t('hero.examples')}
            </a>
          </div>
        </div>
        <picture className="block max-w-4xl mx-auto mt-6">
          <source media="(max-width: 639px)" srcSet={`/hero/sites-hero-mobile-${lang}.webp`} width={800} height={720} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/hero/sites-hero-${lang}.webp`} alt={HERO_ALT[lang] ?? HERO_ALT.en} width={1280} height={720} className="w-full h-auto rounded-2xl" />
        </picture>
      </header>

      {/* ── GRID ── */}
      <main id="demo" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <h2 className="text-xl font-bold text-white mb-4">{t('examples.title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {featured.map((v, i) => (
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
          <a href={`/editor?lang=${lang}`}
            className="flex min-h-[200px] items-center justify-center rounded-2xl p-6 text-center text-lg font-semibold hover:border-[#D4AF37]"
            style={{ border: '1px dashed #64748b', color: '#F3DE8A' }}>
            {t('hero.create')} →
          </a>
        </div>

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
            <p className="text-base max-w-2xl mx-auto mb-8" style={{ color: '#E2E8F0', lineHeight: 1.7 }}>
              {t('banner.body')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                style={{ background: '#D4AF37', color: '#0B1120' }}>
                {t('banner.cta1')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t pt-8 pb-24 sm:pb-8" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="max-w-6xl mx-auto mb-6 px-4 sm:px-6"><EcosystemBar /></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-center"
          style={{ color: '#CBD5E1' }}>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span>S.C.A.L.A. Sites</span>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <a href="https://github.com/Alessandro114/scala-sites" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center hover:text-white transition-colors">GitHub</a>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <span>{t('footer.licensed')}</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-1.5">
            <span>{t('footer.builtWith')}</span>
            <span className="font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>Next.js + TypeScript</span>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <span>{t('footer.poweredBy')}</span>
            <a href="https://get-scala.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center font-medium hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
              S.C.A.L.A.
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
