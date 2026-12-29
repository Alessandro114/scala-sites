import test from 'node:test'
import assert from 'node:assert/strict'
import { countryOf, fieldsFor, missingFields, buildExport, prepareExport, intlDigits, e164, isMobile, draftSite, validateSite, renderSite, buildJsonLd } from '../src/index.mjs'
import { SAMPLES } from '../src/samples.mjs'

const make = async (country, over = {}) => (await draftSite({ facts: { name: 'Prova', country, email: 'a@esempio.invalid', address: { street: 'Rua 1', postal_code: '1000-001', city: 'Lisboa', province: 'LS', country }, ...over }, templateId: 'negozio', lang: 'pt' })).site
const capErrors = async (country, cap) => validateSite(await make(country, { address: { street: 'A', city: 'B', postal_code: cap, country } })).errors.filter((e) => e.path === 'business.address.postal_code')

test('CAP per paese', async () => {
  for (const [c, good, bad] of [['IT', '20121', '2012'], ['ES', '28001', '2800'], ['PT', '1000-001', '10000'], ['DE', '10115', '1011'], ['AT', '1010', '10100'], ['FR', '75001', '7500'], ['GB', 'SW1A 1AA', '12345']]) {
    assert.deepEqual(await capErrors(c, good), [], c); assert.equal((await capErrors(c, bad)).length, 1, c)
  }
  assert.deepEqual(await capErrors('XX', 'K1A 0B1'), [])
})
test('telefono: prefisso, zero nazionale, cellulare', () => {
  for (const [c, n, out] of [['IT', '06 1234567', '39061234567'], ['IT', '+44 7700 900000', '447700900000'], ['PT', '912 345 678', '351912345678'], ['AT', '0660 1234567', '436601234567'], ['GB', '07700 900000', '447700900000'], ['GB', '+44 (0)7700 900000', '447700900000'], ['FR', '00 33 6 12 34 56 78', '33612345678']]) assert.equal(intlDigits(n, c), out, `${c} ${n}`)
  assert.equal(intlDigits('12345678', 'XX'), null); assert.equal(e164('12345678', 'XX'), '12345678'); assert.equal(e164('', 'IT'), undefined)
  for (const [c, yes, no] of [['IT', '+39 333 1234567', '06 1234567'], ['ES', '600 000 000', '910 000 000'], ['PT', '+351 912 345 678', '212 345 678'], ['DE', '0151 1234567', '030 123456'], ['AT', '0660 1234567', '01 2345678'], ['FR', '06 12 34 56 78', '01 23 45 67 89'], ['GB', '07700 900000', '020 7946 0000']]) { assert.ok(isMobile(yes, c), `${c} ${yes}`); assert.ok(!isMobile(no, c), `${c} ${no}`) }
  assert.ok(!isMobile('+39 333 1234567', 'ES')); assert.ok(!isMobile('+1 555 0100', 'XX'))
})
test('jsonld, piè di pagina, provincia e informativa per paese', async () => {
  const pt = await make('PT', { phone: '912 345 678', whatsapp: '912 345 678', vat_id: '500000000' })
  assert.equal(pt.business.country, 'PT')
  const [n] = buildJsonLd(pt); assert.equal(n.telephone, '+351912345678'); assert.equal(n.address.addressCountry, 'PT'); assert.equal(n.address.addressRegion, undefined)
  const files = renderSite(pt).files
  assert.match(files['index.html'], /wa\.me\/351912345678/); assert.match(files['index.html'], / — NIF 500000000/); assert.ok(!/\(LS\)/.test(files['index.html']))
  assert.ok(files['privacy/index.html'].includes('Rua 1, 1000-001 Lisboa.')); assert.ok(files['privacy/index.html'].includes('cnpd.pt')); assert.ok(!files['privacy/index.html'].includes('()'))
  assert.equal(buildJsonLd(await make('XX'))[0].address.addressCountry, undefined)
  const xx = await make('XX', { whatsapp: '600 000 000' }); assert.ok(validateSite(xx).errors.some((e) => e.path === 'business.whatsapp'))
})
test('un sito salvato senza paese resta italiano, con lo stesso risultato', () => {
  for (const s of SAMPLES) {
    const old = structuredClone(s); delete old.business.country; if (old.business.address) delete old.business.address.country
    assert.equal(countryOf(old.business), 'IT')
    const it = structuredClone(old); it.business.country = 'IT'
    assert.deepEqual(renderSite(old).files, renderSite(it).files)
  }
})
test('francese: spazio non separabile prima dei due punti', () => {
  const s = structuredClone(SAMPLES[0]); s.locale = 'fr'
  assert.ok(renderSite(s).files['index.html'].includes('<strong>Horaires\u00a0:</strong>'))
})
test('note legali: pagina per ogni sito, collegata; senza i dati obbligatori non si scarica ma si vede', async () => {
  const s = structuredClone(SAMPLES[0]), files = renderSite(s).files
  assert.match(files['index.html'], /href="note-legali\/">Note legali</); assert.match(files['note-legali/index.html'], /<h1>Note legali<\/h1>/)
  assert.deepEqual(missingFields(s), []); assert.ok(buildExport(s).files['note-legali/index.html'])
  const old = structuredClone(s); delete old.business.vat_id; delete old.business.email; delete old.compliance.controller.vat_id; delete old.compliance.controller.email
  assert.deepEqual(missingFields(old), ['email', 'vat_id']); assert.match(renderSite(old).files['note-legali/index.html'], /\[da compilare\]/)
  assert.deepEqual(prepareExport(old).errors.filter((e) => e.startsWith('legal.')), ['legal.email: obbligatorio', 'legal.vat_id: obbligatorio'])
  assert.throws(() => buildExport(old), /legal\.email/)
  const fr = await make('FR'); assert.deepEqual(missingFields(fr), ['phone', 'publication_director', 'host_name', 'host_address', 'host_phone'])
  assert.ok(fieldsFor('DE', true).required.includes('representative'))
})
