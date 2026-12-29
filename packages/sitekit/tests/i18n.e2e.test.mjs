// Editor in 6 lingue sull'artefatto reale (CSP inclusa): scelta lingua, selettore, niente italiano, niente scorrimento orizzontale a 320/375/1440.
import test from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { E2E, PUBLIC, serve, launch, unzip, tmp, fillLegal } from './helpers/env.mjs'
import { DICT } from '../editor/strings.mjs'
const T = E2E ? test : test.skip
const SIX = ['it', 'en', 'es', 'pt', 'de', 'fr']
let S
T('avvio', async () => { S = await serve(PUBLIC, { editorHeaders: true }) })

// tutto cio' che l'utente legge: testo (anche nascosto nelle select), placeholder, aria-label, title, e il documento di anteprima
const seen = (page) => page.evaluate(() => [document.title, ...[...document.querySelectorAll('body, option')].map((e) => e.innerText || e.textContent), ...[...document.querySelectorAll('[placeholder],[aria-label],[title]')].flatMap((e) => [e.getAttribute('placeholder'), e.getAttribute('aria-label'), e.getAttribute('title')]), document.getElementById('frame').contentDocument.body.textContent].filter(Boolean).join('\n'))
const ITALIAN = /(?<![\p{L}])(il|della|dell’|gli|sono|scrivi|scarica|sito|tuo|tua|facoltativo|orari|foto del|nome dell|attività|anteprima|aggiungi|togli|chiude|apre|voce|manca|mancano)(?![\p{L}])/iu
// nomi delle lingue e il nome del file LEGGIMI-PUBBLICA non sono frasi italiane
const italian = (text) => text.split('\n').filter((l) => ITALIAN.test(l.replace(/LEGGIMI-PUBBLICA\.txt/g, ''))).slice(0, 5)
const overflow = (page) => page.evaluate(() => {
  const w = document.documentElement.clientWidth, bad = []
  if (document.documentElement.scrollWidth > w) bad.push('documento ' + document.documentElement.scrollWidth)
  for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1 && r.left > -500 && r.right > w + 0.5 && !e.closest('dialog:not([open])')) bad.push(`${e.tagName}.${e.className} ${Math.round(r.right)}`) }
  for (const b of document.querySelectorAll('button, label.btn, select, .days label')) if (b.offsetParent && b.tagName !== 'SELECT' && b.scrollWidth > b.clientWidth + 1) bad.push('testo tagliato: ' + b.textContent.trim())
  return bad.slice(0, 5)
})
async function fill(page) {
  await page.selectOption('#template', 'parrucchiere'); await page.fill('#name', 'Test Studio'); await page.fill('#phone', '+39 000 0000000'); await page.fill('#city', 'Milano')
  await page.click('#add-hours'); await page.click('#add-service'); await page.fill('#sp0', '30 €')
  await page.setInputFiles('#photos', path.join(import.meta.dirname, 'fixtures-foto.png')); await page.waitForSelector('#pa0'); await page.waitForTimeout(600)
}

for (const lang of SIX) for (const width of [320, 375, 1440]) T(`${lang} a ${width}px: etichette, selettore, niente scorrimento orizzontale`, async () => {
  const B = await launch({ width, height: 800, locale: { it: 'it-IT', en: 'en-GB', es: 'es-ES', pt: 'pt-PT', de: 'de-DE', fr: 'fr-FR' }[lang] }), p = B.page
  try {
    await p.goto(S.base + '/editor'); await p.waitForSelector('#template option', { state: 'attached' })
    assert.equal(await p.evaluate(() => document.documentElement.lang), lang)
    assert.equal(await p.inputValue('#site_lang'), lang); assert.deepEqual(await p.locator('#site_lang option:not([disabled])').evaluateAll((o) => o.map((x) => x.value)), SIX)
    assert.equal(await p.textContent('label[for=ui-lang]'), DICT[lang].uiLang); assert.ok((await p.locator('#ui-lang').boundingBox()).height >= 44)
    if (lang === 'en' || lang === 'de') assert.deepEqual(italian(await seen(p)), [])
    assert.deepEqual(await overflow(p), [], 'vuoto')
    await fill(p); assert.deepEqual(await overflow(p), [], 'compilato')
    await p.click('#export'); await p.waitForTimeout(400); assert.deepEqual(await overflow(p), [], 'con errori')
    if (lang === 'en' || lang === 'de') assert.deepEqual(italian(await seen(p)), [])
    await p.fill('#sn0', 'Test'); await p.fill('#pa0', 'Test'); await p.fill('#ho0', '09:00'); await p.fill('#hc0', '18:00'); await p.check('#day0'); await fillLegal(p); await p.waitForTimeout(500)
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#export')]); const dir = tmp('i18n'), z = path.join(dir, 's.zip'); await d.saveAs(z); unzip(z, path.join(dir, 'out'))
    await p.locator('#msg details').evaluate((e) => { e.open = true }); assert.deepEqual(await overflow(p), [], 'scaricato')
    if (lang === 'en' || lang === 'de') assert.deepEqual(italian(await seen(p)), [])
    if (width < 1000) { await p.click('#tab-preview'); assert.deepEqual(await overflow(p), [], 'anteprima') }
    assert.deepEqual(B.log.errors, []); assert.deepEqual(B.log.external, [])
  } finally { await B.browser.close() }
})

T('?lang= , selettore salvato, lingua del sito distinta da quella dell’interfaccia', async () => {
  const B = await launch({ width: 375, locale: 'ja-JP' }), p = B.page
  try {
    await p.goto(S.base + '/editor'); await p.waitForSelector('#template option', { state: 'attached' }); assert.equal(await p.evaluate(() => document.documentElement.lang), 'en')
    await p.selectOption('#ui-lang', 'fr'); assert.equal(await p.evaluate(() => document.documentElement.lang), 'fr'); assert.equal(await p.textContent('h1'), DICT.fr.h1)
    await p.reload(); await p.waitForSelector('#template option', { state: 'attached' }); assert.equal(await p.textContent('h1'), DICT.fr.h1)
    await p.goto(S.base + '/editor?lang=de'); await p.waitForSelector('#template option', { state: 'attached' }); assert.equal(await p.textContent('h1'), DICT.de.h1)
    await p.selectOption('#site_lang', 'es'); await p.fill('#name', 'Test'); await p.fill('#phone', '+39 000 0000000'); await p.waitForTimeout(600)
    assert.equal(await p.frameLocator('#frame').locator('html').getAttribute('lang'), 'es'); assert.equal(await p.textContent('h1'), DICT.de.h1)
    await p.selectOption('#ui-lang', 'it'); await p.waitForTimeout(500); assert.equal(await p.inputValue('#site_lang'), 'es'); assert.match(p.url(), /lang=it/)
    assert.deepEqual(B.log.errors, [])
  } finally { await B.browser.close() }
})
T('chiusura', async () => { await S?.close() })
