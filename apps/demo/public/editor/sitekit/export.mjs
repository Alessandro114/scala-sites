// Pacchetto di esportazione: il sito statico + guida di pubblicazione + site.json (per riaprirlo nell'editor).
// Modello "il sito è del cliente": lo carica sul SUO dominio/hosting. Noi non ospitiamo contenuti pubblici di terzi.
import { renderSite } from '/editor/sitekit/render.mjs'
import { validateSite } from '/editor/sitekit/schema.mjs'
import { missingFields } from '/editor/sitekit/legal-paesi.mjs'
import { moderate } from '/editor/sitekit/guard.mjs'
import { zipStore } from '/editor/sitekit/zip.mjs'
import { ASSET } from '/editor/sitekit/schema.mjs'
import { tr, GUIDES } from '/editor/sitekit/messages.mjs'

// Controlli prima di consegnare i file. Errori bloccanti = non si esporta; avvisi = si esporta ma resta noindex.
export function prepareExport(site, { assets = {}, baseUrl, lang = 'it' } = {}) {
  const errors = [], warnings = []
  const t = (k, ...a) => tr(lang, k, ...a)
  const v = validateSite(site, { lang }); for (const e of v.errors) errors.push(`${e.path}: ${e.msg}`)
  if (site?.business) for (const k of missingFields(site)) errors.push(`legal.${k}: ${t('required')}`)
  const m = moderate(site); if (m.blocked) errors.push(t('forbidden', m.blocked_reasons.map((r) => `${r.path} (${t('rule:' + r.rule)})`).join(', ')))
  for (const s of site.sections || []) if (s.type === 'gallery') for (const it of s.items || []) if (ASSET.test(it.src) && !assets[it.src]) errors.push(t('photoMissing', it.src))
  if (baseUrl && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[A-Za-z0-9._~\/-]*)?$/i.test(baseUrl)) errors.push(t('badUrl'))
  const flags = site.compliance?.flags || []
  if (flags.length) warnings.push(t('wFlags', flags.length))
  if (site.compliance?.content_reviewed !== true) warnings.push(t('wUnreviewed'))
  if (!baseUrl) warnings.push(t('wNoUrl'))
  if (m.needs_human) warnings.push(t('wRegulated'))
  return { ok: errors.length === 0, errors, warnings, moderation: m }
}

export const GUIDE_FILE = { it: 'LEGGIMI-PUBBLICA.txt', en: 'README-PUBLISH.txt', es: 'LEEME-PUBLICAR.txt', pt: 'LEIA-PUBLICAR.txt', de: 'ANLEITUNG-VEROEFFENTLICHEN.txt', fr: 'LISEZMOI-PUBLIER.txt' }
export const GUIDE = (site, baseUrl, indexable, lang = 'it') => (GUIDES[lang] || GUIDES.en)(site, baseUrl, indexable)

export function buildExport(site, { assets = {}, baseUrl, lang = 'it' } = {}) {
  const p = prepareExport(site, { assets, baseUrl, lang })
  if (!p.ok) { const e = new Error(tr(lang, 'exportBlocked', p.errors.join('; '))); e.errors = p.errors; throw e }
  const r = renderSite(site, { mode: 'export', baseUrl, uiLang: lang })
  const files = { ...r.files, ...assets, [GUIDE_FILE[lang] || GUIDE_FILE.en]: GUIDE(site, baseUrl, r.meta.indexable, lang), 'site.json': JSON.stringify(site, null, 2) }
  return { files, zip: zipStore(files), meta: r.meta, warnings: p.warnings }
}
