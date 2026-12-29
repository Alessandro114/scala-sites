// Sei lingue: parita' dei dizionari, italiano invariato, scelta della lingua, cancello dei testi legali, siti generati.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { UI, LANGS, LOCALES } from '../src/i18n.mjs'
import { LEGAL, consentText, marketingText } from '../src/legal.mjs'
import { hasLegal, siteLangs } from '../src/site-langs.mjs'
import { MESSAGES, SITE_TEXT, GUIDES } from '../src/messages.mjs'
import { TEMPLATES, getTemplate } from '../src/templates.mjs'
import { TEMPLATE_TEXT } from '../src/templates-i18n.mjs'
import { SAMPLE_TEXT } from '../src/samples-i18n.mjs'
import { SAMPLES, buildSamples } from '../src/samples.mjs'
import { validateSite, renderSite, buildExport, prepareExport, auditHtml, draftSite } from '../src/index.mjs'
import { DICT, RAW, pickLang } from '../editor/strings.mjs'

const SIX = ['it', 'en', 'es', 'pt', 'de', 'fr']
const keys = (o) => Object.keys(o).sort()
const shape = (o) => Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(keys(o).map((k) => [k, shape(o[k])])) : typeof o
const holes = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join()

test('parita’ delle chiavi e dei segnaposto nelle 6 lingue, nessun valore vuoto', () => {
  assert.deepEqual(LANGS, SIX); assert.deepEqual(keys(LOCALES), keys(UI)); assert.deepEqual(keys(UI), [...SIX].sort())
  for (const l of SIX) {
    assert.deepEqual(shape(UI[l]), shape(UI.it), 'UI ' + l); assert.deepEqual(shape(SITE_TEXT[l]), shape(SITE_TEXT.it), 'SITE_TEXT ' + l)
    assert.deepEqual(shape(LEGAL[l]), shape(LEGAL.it), 'LEGAL ' + l); assert.equal(typeof GUIDES[l], 'function')
  }
  for (const [name, table] of [['editor', RAW], ['messaggi', MESSAGES]]) for (const [k, row] of Object.entries(table)) {
    assert.equal(row.length, 6, `${name}.${k}`)
    for (const v of row) { assert.ok(v.trim(), `${name}.${k} vuoto`); assert.equal(holes(v), holes(row[0]), `${name}.${k} segnaposto`) }
  }
  for (const l of SIX.slice(1)) {
    assert.deepEqual(keys(TEMPLATE_TEXT[l]), TEMPLATES.map((t) => t.id).sort(), l); assert.deepEqual(shape(SAMPLE_TEXT[l]), shape(SAMPLE_TEXT.en), 'esempi ' + l)
    for (const t of TEMPLATES) assert.equal(getTemplate(t.id, l).ask.length, t.ask.length, `${l} ${t.id}`)
  }
})

test('index.html: il testo italiano nel markup coincide col dizionario it; ogni chiave usata esiste', () => {
  const root = path.resolve(import.meta.dirname, '..')
  const html = fs.readFileSync(path.join(root, 'editor/index.html'), 'utf8'), app = fs.readFileSync(path.join(root, 'editor/app.mjs'), 'utf8')
  const found = [...html.matchAll(/<(\w+)\b[^>]*?\bdata-i18n="(\w+)"[^>]*>([\s\S]*?)<\/\1>/g)]
  assert.equal(found.length, (html.match(/data-i18n="/g) || []).length)
  for (const [, , k, inner] of found) assert.equal(inner, DICT.it[k], k)
  for (const [, k] of html.matchAll(/data-i18n-attr="[\w-]+:(\w+)"/g)) assert.ok(k in DICT.it, k)
  for (const [, k] of app.matchAll(/\bL\('(\w+)'[,)]/g)) assert.ok(k in DICT.it, 'app.mjs: ' + k)
})

test('scelta lingua: ?lang= , poi salvata, poi browser, poi en', () => {
  assert.equal(pickLang({ search: '?lang=de', saved: 'fr', languages: ['es-ES'] }), 'de')
  assert.equal(pickLang({ search: '?lang=xx', saved: 'fr', languages: ['es-ES'] }), 'fr')
  assert.equal(pickLang({ languages: ['ja-JP', 'pt-BR'] }), 'pt')
  assert.equal(pickLang({ languages: ['ja-JP'] }), 'en')
})

test('cancello legale: nessuna lingua selezionabile senza tutti i testi in LEGAL', () => {
  assert.deepEqual(siteLangs(), SIX)
  for (const l of siteLangs()) assert.ok(Object.hasOwn(LEGAL, l))
  assert.equal(hasLegal('nl'), false); assert.equal(validateSite({ ...SAMPLES[0], locale: 'nl' }).ok, false)
  const saved = LEGAL.de
  try {
    for (const broken of [undefined, { ...saved, cookie: '' }, { consent: saved.consent }]) {
      if (broken) LEGAL.de = broken; else delete LEGAL.de
      assert.equal(hasLegal('de'), false); assert.ok(!siteLangs().includes('de'))
      const s = { ...structuredClone(SAMPLES[0]), locale: 'de' }
      assert.ok(validateSite(s).errors.some((e) => e.path === 'locale')); assert.throws(() => renderSite(s), /sito non valido/); assert.equal(prepareExport(s).ok, false)
    }
  } finally { LEGAL.de = saved }
})

test('siti in 6 lingue: interfaccia, legali, data evento, og:locale, inLanguage, modulo', async () => {
  const marks = { it: 'venerdì', en: 'Friday', es: 'viernes', pt: 'sexta-feira', de: 'Freitag', fr: 'vendredi' }
  for (const l of SIX) {
    const sites = await buildSamples(l)
    for (const s of sites) { assert.ok(validateSite(s).ok, `${l} ${s.template}`); for (const [p, h] of Object.entries(renderSite(s).files)) if (p.endsWith('.html')) assert.deepEqual(auditHtml(h, { page: p }).issues.filter((i) => i.sev === 'error'), [], `${l} ${s.template} ${p}`) }
    const ev = structuredClone(sites.find((s) => s.template === 'associazione')); ev.lead = { mode: 'form' }
    const r = renderSite(ev, { mode: 'export' }), h = r.files['index.html']
    assert.ok(h.includes(`<html lang="${l}">`)); assert.ok(h.includes(`content="${LOCALES[l].og}"`)); assert.ok(h.includes(`"inLanguage":"${l}"`)); assert.ok(h.includes(marks[l]), l + ' data')
    assert.ok(h.includes(`<label for="website">${UI[l].hp}</label>`)); assert.ok(h.includes(consentText(ev.business.name, l))); assert.ok(h.includes(marketingText(ev.business.name, l)))
    assert.equal(UI[l].privacy, LEGAL[l].privacyTitle); assert.ok(r.files['privacy/index.html'].includes(LEGAL[l].hRights)); assert.ok(r.files['cookie/index.html'].includes(LEGAL[l].cookie))
    if (l !== 'it') { for (const f of ['index.html', 'privacy/index.html', 'cookie/index.html']) assert.ok(!/Informativa|Titolare|Orari|Chiamaci|Non compilare|Contatti|Scrivici|Questo sito/.test(r.files[f]), `${l} ${f}: italiano`) }
  }
})

test('bozza, errori e guida nella lingua dell’editor, sito nella sua', async () => {
  const { site, notes } = await draftSite({ facts: { name: 'X Bar', phone: '+39 000 0000000', email: 'x@esempio.invalid', vat_id: 'IT00000000000', address: { street: 'Via A 1', postal_code: '10100', city: 'Torino', province: 'TO' } }, templateId: 'ristorante', lang: 'de', uiLang: 'fr' })
  assert.equal(site.locale, 'de'); assert.equal(site.sections[0].subheadline, 'Restaurant in Torino'); assert.ok(notes.includes(MESSAGES.noteReviews[5]))
  assert.match(validateSite({ ...site, business: { name: 'X' } }, { lang: 'de' }).errors[0].msg, /Telefon/)
  const x = buildExport(site, { lang: 'fr' }); assert.match(x.files['LISEZMOI-PUBLIER.txt'], /PUBLIEZ VOTRE SITE/); assert.match(x.warnings.join(), /noindex/)
  assert.match(buildExport(site).files['LEGGIMI-PUBBLICA.txt'], /PUBBLICA IL TUO SITO/)
})

test('en/es/pt/de/fr: nessuna frase dell’editor identica all’italiano (salvo parole uguali per lingua)', () => {
  const same = new Set(['es:province', 'es:theme_salvia', 'es:thePhoto', 'pt:sName', 'es:email', 'es:cEmail', 'pt:email', 'pt:cEmail', 'en:email', 'en:cEmail', 'es:co_IT', 'es:co_AT', 'es:co_FR', 'en:co_AT', 'en:no', 'es:no'])
  for (const l of ['en', 'es', 'pt', 'de', 'fr']) for (const [k, v] of Object.entries(DICT[l])) if (v === DICT.it[k]) assert.ok(same.has(`${l}:${k}`), `${l}.${k}: ${v}`)
})

test('avviso «modello»: solo in bozza, mai sul sito confermato dal titolare', async () => {
  const { draftSite } = await import('../src/draft.mjs'), { renderSite } = await import('../src/render.mjs'), { LEGAL } = await import('../src/legal.mjs')
  const { site } = await draftSite({ facts: { name: 'X', phone: '+39 000 0000000', email: 'x@esempio.invalid' }, templateId: 'ristorante' })
  site.slug = 'x-bar'
  const privacy = () => renderSite(site, { mode: 'export' }).files['privacy/index.html']
  assert.ok(privacy().includes('<p><strong>Modello'))
  site.compliance.owner_confirm = { at: '2026-12-29T00:00:00Z', version: '2026-12-29', lang: 'it' }
  assert.ok(!privacy().includes('<p><strong>Modello'))
})
