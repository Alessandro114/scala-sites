// Il campo "Paese" nell'artefatto reale: un'attivita' portoghese e una austriaca compilano e scaricano il sito.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { E2E, PUBLIC, serve, launch, unzip, tmp, fillLegal } from './helpers/env.mjs'
const T = E2E ? test : test.skip
let S
T('avvio', async () => { S = await serve(PUBLIC, { editorHeaders: true }) })

const CASES = [
  { lang: 'pt-PT', cc: 'PT', cap: '1000-001', badCap: '10000', phone: '912 345 678', vat: '500000000', label: 'NIF', wa: '351912345678' },
  { lang: 'de-DE', pick: 'AT', cc: 'AT', cap: '1010', badCap: '10100', phone: '0660 1234567', vat: 'ATU00000000', label: 'UID', wa: '436601234567' },
]
for (const c of CASES) for (const width of [320, 375]) T(`${c.cc} a ${width}px: campi del paese, errori, download`, async () => {
  const B = await launch({ width, height: 800, locale: c.lang }), p = B.page
  try {
    await p.goto(S.base + '/editor'); await p.waitForSelector('#country option', { state: 'attached' })
    if (c.pick) await p.selectOption('#country', c.pick)
    assert.equal(await p.inputValue('#country'), c.cc); assert.equal(await p.textContent('label[for=vat_id]'), c.label)
    assert.equal(await p.locator('#province').isVisible(), false); assert.match(await p.getAttribute('#phone', 'placeholder'), new RegExp('^\\+' + c.wa.slice(0, 2)))
    await p.fill('#name', 'Test'); await p.fill('#street', 'Test 1'); await p.fill('#city', 'Test'); await p.fill('#vat_id', c.vat); await p.fill('#phone', c.phone)
    assert.equal(await p.isChecked('#wa_phone'), true)
    await p.waitForTimeout(600)
    // senza i dati delle note legali non si scarica: il messaggio porta al campo
    await p.click('#export'); await p.waitForTimeout(400)
    assert.equal(await p.locator('#e-is_company').count(), 1); assert.equal(await p.locator('#e-email').count(), 1); assert.equal(await p.evaluate(() => document.activeElement.id), 'is_company')
    assert.ok(await p.locator('#legal-missing').count())
    assert.equal(await p.locator('#complaints_book').isVisible(), c.cc === 'PT')
    await p.selectOption('#is_company', '1'); assert.ok(await p.locator('#lg_legal_form').count())
    await fillLegal(p)
    await p.fill('#postal_code', c.badCap.slice(0, await p.locator('#postal_code').evaluate((e) => e.maxLength))); await p.locator('#postal_code').blur()
    if (c.cc === 'PT') assert.equal(await p.locator('#e-postal_code').count(), 1)
    await p.fill('#postal_code', c.cap); await p.locator('#postal_code').blur(); await p.waitForTimeout(600)
    assert.equal(await p.locator('#e-postal_code').count(), 0)
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth))
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#export')]); const dir = tmp('paese'), z = path.join(dir, 's.zip'); await d.saveAs(z); unzip(z, path.join(dir, 'out'))
    const html = fs.readFileSync(path.join(dir, 'out/index.html'), 'utf8'), json = JSON.parse(fs.readFileSync(path.join(dir, 'out/site.json'), 'utf8'))
    assert.equal(json.business.country, c.cc); assert.equal(json.business.address.province, undefined)
    assert.ok(html.includes(`wa.me/${c.wa}`)); assert.ok(html.includes(`"addressCountry":"${c.cc}"`)); assert.ok(html.includes(`"telephone":"+${c.wa}"`)); assert.ok(html.includes(`${c.label} ${c.vat}`)); assert.ok(html.includes('href="note-legali/"'))
    const note = fs.readFileSync(path.join(dir, 'out/note-legali/index.html'), 'utf8'); assert.ok(!/\[(a preencher|noch auszufüllen)\]/.test(note)); assert.equal(json.compliance.controller.is_company, true)
    await p.reload(); await p.waitForSelector('#country option', { state: 'attached' }); assert.equal(await p.inputValue('#lg_legal_form'), 'Test')
    // site.json di prima (senza dati legali) riaperto: elenca i mancanti
    const st = json.editor_state.state; delete st.legal; delete st.is_company; delete st.complaints_book; delete st.country; st.email = ''; const old = path.join(dir, 'old.json'); fs.writeFileSync(old, JSON.stringify(json))
    p.on('dialog', (x) => x.accept()); await p.setInputFiles('#import', old); await p.waitForTimeout(700)
    assert.equal(await p.inputValue('#country'), 'IT'); assert.ok(await p.locator('#review [data-goto=is_company]').count()); assert.ok(await p.locator('#review [data-goto=email]').count())
    assert.deepEqual(B.log.errors, []); assert.deepEqual(B.log.external, [])
  } finally { await B.browser.close() }
})
T('chiusura', async () => { await S?.close() })
