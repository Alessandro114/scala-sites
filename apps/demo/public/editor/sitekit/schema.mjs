// Modello del sito (JSON) e validazione. Nessuna dipendenza: la stessa funzione gira in Node, in un Worker e nel test.
import { CLIENT_THEMES, THEMES, isHex } from '/editor/sitekit/theme.mjs'
import { DAYS } from '/editor/sitekit/i18n.mjs'
import { hasLegal, siteLangs } from '/editor/sitekit/site-langs.mjs'
import { tr } from '/editor/sitekit/messages.mjs'
import { COUNTRIES, countryOf } from '/editor/sitekit/countries.mjs'

export const SCHEMA_VERSION = 1
export const STATUSES = ['draft', 'review', 'preview', 'live', 'suspended']
export const SECTION_TYPES = ['hero', 'about', 'services', 'hours', 'gallery', 'reviews', 'contact', 'map', 'faq', 'request', 'event', 'links']
export const REGULATED = ['none', 'health', 'legal', 'finance']
// Tipi schema.org ammessi (whitelist: nessun tipo scelto liberamente dall'utente o dall'AI).
export const SCHEMA_TYPES = ['LocalBusiness', 'Restaurant', 'CafeOrCoffeeShop', 'BarOrPub', 'Bakery', 'HairSalon', 'BeautySalon', 'BarberShop', 'Plumber', 'Electrician', 'HomeAndConstructionBusiness', 'GeneralContractor', 'LegalService', 'AccountingService', 'ProfessionalService', 'Dentist', 'MedicalClinic', 'Physiotherapy', 'LodgingBusiness', 'BedAndBreakfast', 'Hotel', 'GymOrFitnessClub', 'SportsActivityLocation', 'Store', 'ClothingStore', 'Florist', 'Organization', 'NGO', 'ProfilePage']
export const LIMITS = { sections: 14, services: 40, faq: 20, gallery: 12, reviews: 12, links: 12, text: 1200, short: 160, name: 80 }

const SAFE = /^[^<>\u0000]*$/ // niente tag: il renderer fa comunque escape, ma i dati restano puliti
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const PHONE = /^\+?[0-9 ()./-]{6,20}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const ASSET = /^assets\/[a-z0-9][a-z0-9._-]{0,80}\.(webp|jpg|jpeg|png|avif)$/i
const HTTPS = /^https:\/\/[^\s<>"']+$/i

export function validateSite(site, { lang = 'it' } = {}) {
  const errors = [], warnings = []
  const t = (k, ...a) => tr(lang, k, ...a)
  const err = (path, msg) => errors.push({ path, msg })
  const str = (v, path, { max = LIMITS.short, required = false } = {}) => {
    if (v == null || v === '') { if (required) err(path, t('required')); return }
    if (typeof v !== 'string') return err(path, t('mustBeText'))
    if (v.length > max) err(path, t('maxChars', max))
    if (!SAFE.test(v)) err(path, t('noTags'))
  }
  if (!site || typeof site !== 'object') return { ok: false, errors: [{ path: '', msg: t('siteMissing') }], warnings }
  if (site.schema_version !== SCHEMA_VERSION) err('schema_version', t('expected', SCHEMA_VERSION))
  if (!/^[a-z0-9][a-z0-9-]{2,40}$/.test(site.slug || '')) err('slug', t('slug'))
  if (!hasLegal(site.locale)) err('locale', siteLangs().join(' | '))
  if (!STATUSES.includes(site.status)) err('status', STATUSES.join(' | '))
  if (!site.template) err('template', t('required'))

  const b = site.business || {}
  str(b.name, 'business.name', { required: true, max: LIMITS.name })
  str(b.tagline, 'business.tagline'); str(b.description, 'business.description', { max: 300 })
  if (b.phone && !PHONE.test(b.phone)) err('business.phone', t('badFormat'))
  if (b.whatsapp && !PHONE.test(b.whatsapp)) err('business.whatsapp', t('badFormat'))
  if (b.email && !EMAIL.test(b.email)) err('business.email', t('badFormat'))
  if (!b.phone && !b.email && !b.whatsapp) err('business', t('needContact'))
  const a = b.address, country = countryOf(b), cap = COUNTRIES[country].cap
  if (country === 'XX' && b.whatsapp && !/^\s*(\+|00)/.test(b.whatsapp)) err('business.whatsapp', t('needPrefix'))
  if (a) { for (const k of ['street', 'postal_code', 'city', 'province']) str(a[k], `business.address.${k}`, { max: 80 }); if (a.postal_code && cap && !cap.test(a.postal_code)) err('business.address.postal_code', t(COUNTRIES[country].capErr)); if (country === 'IT' && a.province && !/^[A-Za-z]{2}$/.test(a.province)) err('business.address.province', t('prov2')) }
  if (b.geo && !(Math.abs(b.geo.lat) <= 90 && Math.abs(b.geo.lng) <= 180)) err('business.geo', t('badGeo'))
  for (const [i, h] of (b.hours || []).entries()) {
    if (!Array.isArray(h.days) || !h.days.length || h.days.some((d) => !DAYS.includes(d))) err(`business.hours.${i}.days`, t('days', DAYS.join(',')))
    if (!TIME.test(h.opens || '') || !TIME.test(h.closes || '')) err(`business.hours.${i}`, t('timeFmt'))
    else if (h.opens === h.closes) err(`business.hours.${i}`, t('sameTime'))
  }
  for (const k of ['instagram', 'facebook']) if (b.social?.[k] && !HTTPS.test(b.social[k]) && k === 'facebook') err(`business.social.${k}`, 'https://')

  const br = site.brand || {}
  if (br.theme && !THEMES[br.theme]) err('brand.theme', t('badTheme'))
  if (br.accent && !isHex(br.accent)) err('brand.accent', t('badColor'))

  if (!SCHEMA_TYPES.includes(site.schema_org?.type)) err('schema_org.type', t('badType'))

  const secs = site.sections
  if (!Array.isArray(secs) || !secs.length) err('sections', t('oneSection'))
  else {
    if (secs.length > LIMITS.sections) err('sections', t('max', LIMITS.sections))
    const ids = new Set()
    secs.forEach((s, i) => {
      const p = `sections.${i}`
      if (!SECTION_TYPES.includes(s.type)) return err(p + '.type', t('badSection'))
      if (!/^[a-z0-9][a-z0-9-]{0,30}$/.test(s.id || '')) err(p + '.id', t('badId')); else if (ids.has(s.id)) err(p + '.id', t('dupId')); ids.add(s.id)
      str(s.title, p + '.title', { max: 80 })
      if (s.type === 'hero') { str(s.headline, p + '.headline', { required: true, max: 100 }); str(s.subheadline, p + '.subheadline', { max: 220 }); if (s.cta && !['whatsapp', 'call', 'request', 'directions'].includes(s.cta)) err(p + '.cta', t('badCta')) }
      if (s.type === 'about') str(s.text, p + '.text', { max: LIMITS.text, required: true })
      if (s.type === 'services') { if (!Array.isArray(s.items) || s.items.length > LIMITS.services) err(p + '.items', t('itemsRange', LIMITS.services)); (s.items || []).forEach((it, j) => { str(it.name, `${p}.items.${j}.name`, { required: true, max: 80 }); str(it.description, `${p}.items.${j}.description`, { max: 300 }); str(it.price, `${p}.items.${j}.price`, { max: 30 }) }) }
      if (s.type === 'faq') { if (!Array.isArray(s.items) || s.items.length > LIMITS.faq) err(p + '.items', t('itemsRange', LIMITS.faq)); (s.items || []).forEach((it, j) => { str(it.q, `${p}.items.${j}.q`, { required: true, max: 160 }); str(it.a, `${p}.items.${j}.a`, { required: true, max: 600 }) }) }
      if (s.type === 'gallery') { if ((s.items || []).length > LIMITS.gallery) err(p + '.items', t('max', LIMITS.gallery)); (s.items || []).forEach((it, j) => { if (!ASSET.test(it.src || '')) err(`${p}.items.${j}.src`, t('onlyUploaded')); if (!it.alt) err(`${p}.items.${j}.alt`, t('altRequired')); str(it.alt, `${p}.items.${j}.alt`, { max: 140 }) }) }
      if (s.type === 'reviews') (s.items || []).forEach((it, j) => {
        // Recensioni solo VERE: servono fonte e consenso dell'autore. Niente fonte = errore, non avviso.
        str(it.author, `${p}.items.${j}.author`, { required: true, max: 60 }); str(it.text, `${p}.items.${j}.text`, { required: true, max: 500 })
        if (!it.source) err(`${p}.items.${j}.source`, t('reviewSource'))
        if (it.consent !== true) err(`${p}.items.${j}.consent`, t('reviewConsent'))
        if (it.source_url && !HTTPS.test(it.source_url)) err(`${p}.items.${j}.source_url`, 'https://')
        if (it.rating != null && !(it.rating >= 1 && it.rating <= 5)) err(`${p}.items.${j}.rating`, '1-5')
      })
      if (s.type === 'links') (s.items || []).forEach((it, j) => { str(it.label, `${p}.items.${j}.label`, { required: true, max: 60 }); if (!HTTPS.test(it.url || '')) err(`${p}.items.${j}.url`, 'https://') })
      if (s.type === 'event') { if (isNaN(Date.parse(s.starts_at))) err(p + '.starts_at', t('isoDate')); str(s.place, p + '.place', { max: 120 }); str(s.text, p + '.text', { max: LIMITS.text }) }
    })
  }
  const seo = site.seo || {}
  str(seo.title, 'seo.title', { required: true, max: 70 }); str(seo.description, 'seo.description', { required: true, max: 170 })
  if (seo.indexable === true && site.compliance?.content_reviewed !== true) err('seo.indexable', t('indexable'))
  if (site.lead && !['links', 'form'].includes(site.lead.mode)) err('lead.mode', 'links | form')
  const c = site.compliance || {}
  if (!REGULATED.includes(c.regulated || 'none')) err('compliance.regulated', REGULATED.join(' | '))
  if (c.cookie_mode && c.cookie_mode !== 'none') err('compliance.cookie_mode', t('cookieNone'))
  if (site.status === 'live') {
    if (c.content_reviewed !== true) err('compliance.content_reviewed', t('liveReviewed'))
    if ((c.flags || []).length) err('compliance.flags', t('liveFlags', c.flags.length))
    const ct = c.controller || {}
    if (!ct.name) err('compliance.controller.name', t('controller'))
    if (!ct.email) err('compliance.controller.email', t('privacyContact'))
  }
  return { ok: errors.length === 0, errors, warnings }
}

export const hasSection = (site, type) => (site.sections || []).some((s) => s.type === type && s.visible !== false)
export { CLIENT_THEMES }
