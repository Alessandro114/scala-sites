import { resolveTheme } from '/editor/sitekit/theme.mjs'
// Editor nel browser: nessun backend, nessun invio di dati. Stato -> draftSite -> renderSite -> iframe; esporta lo ZIP.
import { TEMPLATES, getTemplate } from '/editor/sitekit/templates.mjs'
import { draftSite } from '/editor/sitekit/draft.mjs'
import { renderSite } from '/editor/sitekit/render.mjs'
import { buildExport, prepareExport } from '/editor/sitekit/export.mjs'
import { CLIENT_THEMES } from '/editor/sitekit/theme.mjs'
import { DAYS, UI, LANGS, LOCALES } from '/editor/sitekit/i18n.mjs'
import { siteLangs } from '/editor/sitekit/site-langs.mjs'
import { tr as msg } from '/editor/sitekit/messages.mjs'
import { DICT, pickLang } from '/editor/strings.mjs'
import { esc } from '/editor/sitekit/html.mjs'
import { fieldsFor, missingFields, noticeHtml, OWNER_CONFIRM } from '/editor/sitekit/legal-paesi.mjs'
import { COUNTRIES, COUNTRY_CODES, LANG_COUNTRY, isMobile } from '/editor/sitekit/countries.mjs'

const $ = (id) => document.getElementById(id)
const KEY = 'scala-sites-editor-v1', LANG_KEY = 'scala-sites-lang'
const savedLang = () => { try { return localStorage.getItem(LANG_KEY) } catch { return null } }
let lang = pickLang({ search: location.search, saved: savedLang(), languages: navigator.languages?.length ? navigator.languages : [navigator.language] })
const L = (k, ...a) => a.reduce((s, x, i) => s.split(`{${i}}`).join(x), DICT[lang][k])
// lingua del SITO (distinta da quella dell'interfaccia): solo lingue con testo legale
const siteLang = () => { const ok = siteLangs(); return ok.includes(st.site_lang) ? st.site_lang : ok.includes(lang) ? lang : 'en' }
const blank = () => ({ confirm_owner: '', site_lang: '', country: '', is_company: '', complaints_book: '', legal: {}, template: 'ristorante', name: '', legal_name: '', vat_id: '', street: '', postal_code: '', city: '', province: '', phone: '', whatsapp: '', wa_phone: null, email: '', maps_url: '', service_area: '', free_text: '', hours: [], closed_rest: false, services: [], theme: '', accent: '', use_accent: false, lead_mode: 'links', base_url: '', confirm_all: false, photos: [] })
let st = blank()
const assets = {}          // 'assets/foto-1.webp' -> Uint8Array
const urls = {}            // 'assets/foto-1.webp' -> object URL (solo anteprima)
let site = null, timer = null

// paese dell'attivita': scelto dal titolare, altrimenti quello della lingua del sito
const country = () => COUNTRIES[st.country] ? st.country : LANG_COUNTRY[siteLang()]
const dialPh = () => `+${COUNTRIES[country()].dial || '000'} 000 0000000`
// cellulare del paese => si presume WhatsApp; fisso o estero => no, finche' il titolare non spunta la casella
const hasWa = () => st.wa_phone ?? isMobile(st.phone, country())
// note legali: campi che hanno gia' una casella nel modulo; gli altri compaiono secondo paese e tipo di impresa
const OWN = { name: 'name', address: 'street', email: 'email', phone: 'phone', vat_id: 'vat_id' }
const legalFields = () => fieldsFor(country(), st.is_company === '1')
const extraKeys = () => { const f = legalFields(); return [...f.required, ...f.optional].filter((k) => !OWN[k]) }
const legalId = (k) => OWN[k] || 'lg_' + k
// etichette dei campi nella lingua dell'interfaccia: sono quelle della pagina "note legali" (un solo testo, quello di legal-paesi)
function legalLabels(uiLang = lang) {
  const keys = ['name', 'address', 'email', ...Object.values(legalFields()).flat()]
  const html = noticeHtml({ business: { name: 'x' }, compliance: { controller: { ...Object.fromEntries(keys.map((k) => [k, `§${k}§`])), country: country(), is_company: st.is_company === '1' } } }, uiLang)
  return Object.fromEntries([...html.matchAll(/<strong>([^<]*)<\/strong><br>§(\w+)§/g)].map((m) => [m[2], m[1]]))
}
// dati senza i quali il sito non si scarica: [campo del modulo, nome in parole]
function legalGaps() {
  if (!site) return []
  const names = legalLabels(), out = []
  if (!st.is_company) out.push(['is_company', L('isCompany')])
  if (country() === 'PT' && !st.complaints_book) out.push(['complaints_book', L('livro')])
  for (const k of missingFields(site.s)) out.push([legalId(k), names[k] || k])
  return out
}
function legalUI() {
  const f = legalFields(), names = legalLabels()
  const box = (k) => `<div class="field"><label for="lg_${k}">${esc(names[k])}${f.required.includes(k) ? ' *' : ''}</label><input id="lg_${k}" maxlength="200" value="${esc(st.legal[k] || '')}"></div>`
  // i facoltativi stanno richiusi (aperti se gia' compilati o se lo erano)
  const req = extraKeys().filter((k) => f.required.includes(k)), opt = extraKeys().filter((k) => !f.required.includes(k))
  const open = $('legal-fields').querySelector('details')?.open || opt.some((k) => st.legal[k])
  $('legal-fields').innerHTML = req.map(box).join('') + (opt.length ? `<details class="help"${open ? ' open' : ''}><summary>${L('moreLegal').replace('{0}', opt.length)}</summary>${opt.map(box).join('')}</details>` : '')
  $('is_company').value = st.is_company; $('complaints_book').value = st.complaints_book
  $('livro-field').hidden = country() !== 'PT'
  $('ei-hint').hidden = !(country() === 'FR' && st.is_company === '0')
}
// salvataggi di prima del campo "paese": erano italiani
const restore = (saved, keep = saved.name || saved.phone || saved.street || saved.city) => ({ ...blank(), country: keep ? 'IT' : '', ...saved, photos: [] })

// Le foto restano nel browser anche dopo un ricaricamento (IndexedDB)
const idb = (mode, fn) => new Promise((res, rej) => { const o = indexedDB.open(KEY, 1); o.onupgradeneeded = () => o.result.createObjectStore('p'); o.onerror = () => rej(o.error); o.onsuccess = () => { const tx = o.result.transaction('p', mode), r = fn(tx.objectStore('p')); tx.oncomplete = () => { o.result.close(); res(r?.result) }; tx.onerror = () => rej(tx.error) } })
const savePhotos = () => idb('readwrite', (s) => s.put(st.photos.map((p) => ({ ...p, bytes: assets[p.path] })), 'all')).catch(() => {})
async function loadPhotos() {
  const list = await idb('readonly', (s) => s.get('all')).catch(() => null)
  for (const { bytes, ...p } of list || []) { assets[p.path] = bytes; urls[p.path] = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' })); st.photos.push(p) }
}

const load = () => { try { const j = localStorage.getItem(KEY); if (j) st = restore(JSON.parse(j)) } catch {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...st, photos: [] })) } catch {} }

function toFacts() {
  const g = st, t = getTemplate(g.template, siteLang())
  const num = (s) => String(s || '').trim()
  const facts = {
    name: num(g.name), legal_name: num(g.legal_name) || undefined, vat_id: num(g.vat_id) || undefined,
    phone: num(g.phone) || undefined, whatsapp: num(g.whatsapp) || (hasWa() && num(g.phone)) || undefined, email: num(g.email) || undefined,
    free_text: num(g.free_text), maps_url: num(g.maps_url) || undefined, accent: g.use_accent ? g.accent : undefined,
    service_area: num(g.service_area) ? num(g.service_area).split(',').map((x) => x.trim()).filter(Boolean) : undefined,
    hours: g.hours.filter((h) => h.days.length && h.opens && h.closes),
    services: g.services.filter((s) => num(s.name)).map((s) => ({ name: num(s.name), ...(num(s.description) ? { description: num(s.description) } : {}), ...(num(s.price) ? { price: num(s.price) } : {}) })),
    gallery: g.photos.map((p) => ({ src: p.path, alt: num(p.alt) || '', width: p.w, height: p.h })).filter((p) => p.alt),
  }
  const cc = facts.country = country()
  if (num(g.street) || num(g.city)) facts.address = { street: num(g.street), postal_code: cc === 'GB' ? num(g.postal_code).toUpperCase() : num(g.postal_code), city: num(g.city), ...(cc === 'IT' ? { province: num(g.province).toUpperCase() } : {}), country: cc }
  if (!facts.hours.length) delete facts.hours
  else if (g.closed_rest) facts.hours_closed = true
  return { facts, t }
}

async function build() {
  const { facts, t } = toFacts()
  if (!facts.name) { site = null; return example(t) }
  const { site: s, notes } = await draftSite({ facts, templateId: st.template, lang: siteLang(), uiLang: lang })
  s.slug = (s.slug || 'sito').replace(/^-+|-+$/g, '') || 'sito'; if (s.slug.length < 3) s.slug = (s.slug + '-sito').slice(0, 41)
  if (st.theme) s.brand.theme = st.theme
  s.lead = { mode: st.lead_mode }
  const ctl = s.compliance.controller
  for (const k of extraKeys()) if (st.legal[k]?.trim()) ctl[k] = st.legal[k].trim()
  if (st.is_company) ctl.is_company = st.is_company === '1'
  if (country() === 'PT' && st.complaints_book) ctl.complaints_book = st.complaints_book === '1'
  if (st.confirm_all) { s.compliance.content_reviewed = true; s.compliance.flags = []; s.seo.indexable = true }
  if (s.compliance.regulated && s.compliance.regulated !== 'none') s.compliance.regulated_ack = st.confirm_all
  if (st.confirm_owner) s.compliance.owner_confirm = { at: st.confirm_owner, version: '2026-12-29', lang }
  s.editor_state = { v: 1, state: { ...st, photos: st.photos.map((p) => ({ path: p.path, alt: p.alt, w: p.w, h: p.h })) } }
  site = { s, notes, facts, t }
}

let sample = ''
async function example(t) {
  const { site: s } = await draftSite({ facts: { name: DICT[siteLang()].exName, country: country(), phone: dialPh(), free_text: DICT[siteLang()].exText }, templateId: t.id, lang: siteLang() })
  s.slug = 'esempio'
  sample = renderSite(s, { mode: 'preview', uiLang: lang }).files['index.html'].replace(/<div class="prev"[^>]*>[^<]*<\/div>/, `<div class="prev" lang="${lang}">${esc(L('exBanner'))}</div>`).replace(/<mark class="tbv">|<\/mark>|<span class="note"> \([^)]*\)<\/span>/g, '')
}

function renderPreview() {
  $('stale').hidden = true
  if (!site) { $('frame').srcdoc = sample; return null }
  try {
    // senza contatti l'anteprima mostra comunque il sito vero, con un numero di esempio solo qui
    const none = noContact(), s = none ? { ...site.s, business: { ...site.s.business, phone: dialPh() } } : site.s
    if (none) { $('stale').textContent = L('staleContact'); $('stale').hidden = false }
    let html = renderSite({ ...s, editor_state: undefined }, { mode: 'preview', uiLang: lang }).files['index.html']
    for (const [p, u] of Object.entries(urls)) html = html.split(`src="${p}"`).join(`src="${u}"`)
    $('frame').srcdoc = html
    return null
  } catch (e) {
    // si tiene l'ultima anteprima valida: un campo sbagliato non deve svuotarla
    if (!$('frame').srcdoc) $('frame').srcdoc = sample
    $('stale').innerHTML = L('staleFix', (e.errors || []).map((x) => jump(x.path)).join(', ') || L('theData')); $('stale').hidden = false
    return e
  }
}

const FIELD = { 'business.name': ['name', 'fName'], 'business.phone': ['phone', 'phone'], 'business.whatsapp': ['whatsapp', null], 'business.email': ['email', 'email'], 'business': ['phone', 'fContacts'], 'business.address.postal_code': ['postal_code', 'cap'], 'business.address.province': ['province', 'province'], 'business.address.street': ['street', 'fStreet'], 'business.address.city': ['city', 'city'] }
// percorso tecnico (es. sections.2.items.0.price) -> [campo del modulo, nome in parole]
function human(path) {
  if (FIELD[path]) return [FIELD[path][0], FIELD[path][1] ? L(FIELD[path][1]) : 'WhatsApp']
  const lg = /^legal\.(\w+)$/.exec(path)
  if (lg) return [legalId(lg[1]), legalLabels()[lg[1]] || lg[1]]
  const m = /^sections\.(\d+)(?:\.items\.(\d+))?(?:\.(\w+))?$/.exec(path)
  if (m) {
    const sec = site?.s.sections[+m[1]], it = m[2] != null ? sec?.items?.[+m[2]] : null
    if (sec?.type === 'services' && it) { const k = st.services.findIndex((x) => x.name.trim() === it.name), f = { price: ['sp', 'price'], description: ['sd', 'description'], name: ['sn', 'sName'] }[m[3]] || ['sn', 'item']; return [f[0] + k, L('fieldOf', L(f[1]), it.name)] }
    if (sec?.type === 'about') return ['free_text', L('about')]
    if (sec?.type === 'hero') return ['name', L(m[3] === 'headline' ? 'headline' : 'subtitle')]
    if (sec?.type === 'gallery') return ['pa' + m[2], L('photoDesc', +m[2] + 1)]
    return ['template', L('pageContent')]
  }
  const h = /^business\.hours\.(\d+)/.exec(path)
  if (h) return ['ho' + h[1], L('hoursSlot', +h[1] + 1)]
  return ['template', L('siteCheck')]
}
const jump = (path) => { const [id, label] = human(path); return `<button type="button" class="linkbtn" data-goto="${id}">${esc(label)}</button>` }
const fromText = (e) => { const m = /^([\w.]+): (.*)$/.exec(e); return m ? `${jump(m[1])}: ${esc(m[2])}` : esc(e) }
// righe compilate a meta': non si scartano in silenzio
function halfRows() {
  const out = []
  st.hours.forEach((h, i) => { if (!h.days.length && !h.opens && !h.closes) return; const add = (id, msg) => out.push({ id, label: L('hoursSlot', i + 1), msg }); if (!h.days.length) add(`day${i}`, L('pickDay')); if (!h.opens) add(`ho${i}`, L('writeOpens')); if (!h.closes) add(`hc${i}`, L('writeCloses')) })
  st.services.forEach((s, i) => { if (!s.name.trim() && (s.price?.trim() || s.description?.trim())) out.push({ id: 'sn' + i, label: L('itemN', i + 1), msg: L('writeName') }) })
  return out
}
const noContact = () => ![st.phone, st.whatsapp, st.email].some((v) => v.trim())
const noAlt = () => st.photos.map((p, i) => (p.alt.trim() ? null : i)).filter((i) => i != null)

function renderReview(err) {
  const el = $('review'), out = []
  const c = [(st.whatsapp.trim() || (hasWa() && st.phone.trim())) && 'WhatsApp', st.phone.trim() && L('cPhone'), st.email.trim() && L('cEmail')].filter(Boolean)
  $('contacts').textContent = c.length ? L('contactsDirect', c.join(', ')) : L('contactsNone')
  if (!site) return void (el.innerHTML = `<p class="note">${L('startName')}</p>`)
  if (err) out.push(`<p class="err">${L('toFix')}</p><ul>${(err.errors || [{ path: '', msg: err.message }]).map((e) => `<li>${e.path ? jump(e.path) + ': ' : ''}${esc(e.msg)}</li>`).join('')}</ul>`)
  const flags = site.s.compliance.flags
  if (flags.length && !st.confirm_all) out.push(`<p>${L('lastCheck')}</p><ul>${flags.map((p) => `<li>${jump(p)}: “${esc(value(p).slice(0, 80))}”</li>`).join('')}</ul>`)
  if (!st.free_text.trim() && !st.services.some((s) => s.name.trim())) out.push(`<p class="warn">${L('thinSite')}</p>`)
  const notes = site.notes.filter((n) => n !== msg(lang, 'noteReviews'))
  if (notes.length) out.push(`<p><strong>${L('missing')}</strong></p><ul>${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`)
  const p = prepareExport(site.s, { assets, baseUrl: st.base_url || undefined, lang })
  p.errors = p.errors.filter((e) => !e.startsWith('legal.')) // i dati mancanti per le note legali hanno il loro elenco
  const gaps = legalGaps()
  if (gaps.length) out.push(`<p class="err" id="legal-missing">${L('legalMissing')}</p><ul>${gaps.map(([id, name]) => `<li><button type="button" class="linkbtn" data-goto="${id}">${esc(name)}</button></li>`).join('')}</ul>`)
  const half = halfRows()
  if (half.length) out.push(`<p class="err">${L('toComplete')}</p><ul>${half.map((h) => `<li><button type="button" class="linkbtn" data-goto="${h.id}">${h.label}</button>: ${h.msg}</li>`).join('')}</ul>`)
  if (noContact()) out.push(`<p class="err">${L('blockContact', `<button type="button" class="linkbtn" data-goto="phone">${L('contactAny')}</button>`)}</p>`)
  else if (noAlt().length) out.push(`<p class="err">${L('blockAlt', noAlt().map((i) => `<button type="button" class="linkbtn" data-goto="pa${i}">${L('thePhoto', i + 1)}</button>`).join(', '))}</p>`)
  else if (half.length || (gaps.length && !p.errors.length)) {} else if (p.errors.length) out.push(`<p class="err">${L('blocked')}</p><ul>${p.errors.map((e) => `<li>${fromText(e)}</li>`).join('')}</ul>`)
  else if (st.confirm_all && st.confirm_owner && st.base_url && !gaps.length) out.push(`<p class="ok">${L('ready')}</p>`)
  else out.push(`<p>${L('draftOk')}</p>`)
  el.innerHTML = out.join('')
}
const value = (path) => { let v = site.s; for (const k of path.split('.')) v = v?.[k]; return String(v ?? '') }

// controllo mentre si scrive: messaggio sotto il campo
const RULES = {
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'r_email'],
  phone: [(v) => /^\+?[0-9 ()./-]{6,20}$/.test(v), 'r_phone'],
  whatsapp: [(v) => /^\+?[0-9 ()./-]{6,20}$/.test(v), 'r_phone'],
  vat_id: [(v) => COUNTRIES[country()].vat?.test(v) ?? true, () => country() === 'IT' ? 'r_vat' : 'r_vat_' + country()],
  postal_code: [(v) => COUNTRIES[country()].cap?.test(v) ?? true, () => ({ cap5: 'r_cap', cap4: 'r_cap4', capPT: 'r_capPT', capGB: 'r_capGB' })[COUNTRIES[country()].capErr]],
  province: [(v) => country() !== 'IT' || /^[A-Za-z]{2}$/.test(v), 'r_province'],
  base_url: [(v) => /^https:\/\/[^\s]+\.[a-z]{2,}/i.test(v), 'r_url'],
}
function fieldError(id, msg) {
  const el = $(id); if (!el) return
  $('e-' + id)?.remove()
  if (!msg) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); return }
  el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'e-' + id)
  ;(el.closest('.days') ? el.closest('.days') : el).insertAdjacentHTML('afterend', `<p class="err ferr" id="e-${id}">${esc(msg)}</p>`)
}
const check = (id) => { const r = RULES[id]; if (r) { const v = $(id).value.trim(); fieldError(id, v && !r[0](v) ? L(typeof r[1] === 'function' ? r[1]() : r[1]) : '') } }
const goTo = (id) => { show(false); const el = $(id); if (!el) return; el.scrollIntoView({ block: 'center' }); el.focus() }
function show(preview) { document.body.classList.toggle('pv', preview); $('tab-form').setAttribute('aria-pressed', !preview); $('tab-preview').setAttribute('aria-pressed', preview); if (preview) scrollTo(0, 0) }

function hoursUI() {
  $('hours').innerHTML = st.hours.map((h, i) => `<div class="hrow" data-i="${i}"><div class="days" role="group" aria-label="${esc(L('daysGroup', i + 1))}">${DAYS.map((d) => `<label><input type="checkbox" data-k="day" ${d === DAYS[0] ? `id="day${i}"` : ''} data-d="${d}" ${h.days.includes(d) ? 'checked' : ''}> ${UI[lang].days[d]}</label>`).join('')}</div>
  <div class="times"><div class="field"><label for="ho${i}">${L('opens')}</label><input id="ho${i}" type="time" data-k="opens" value="${esc(h.opens)}"></div><div class="field"><label for="hc${i}">${L('closes')}</label><input id="hc${i}" type="time" data-k="closes" value="${esc(h.closes)}"></div><button type="button" class="btn btn-secondary" data-k="rm-hours">${L('remove')}</button></div></div>`).join('')
}
function servicesUI() {
  $('services').innerHTML = st.services.map((s, i) => `<div class="srow" data-i="${i}"><div class="field"><label for="sn${i}">${L('sName')}</label><input id="sn${i}" data-k="sname" maxlength="80" value="${esc(s.name)}"></div><div class="field"><label for="sd${i}">${L('sDesc')}</label><input id="sd${i}" data-k="sdesc" maxlength="300" value="${esc(s.description || '')}"></div><div class="field"><label for="sp${i}">${L('sPrice')}</label><input id="sp${i}" data-k="sprice" maxlength="30" value="${esc(s.price || '')}"></div><button type="button" class="btn btn-secondary" data-k="rm-service">${L('remove')}</button></div>`).join('')
}
function photosUI() {
  $('photo-list').innerHTML = st.photos.map((p, i) => `<div class="prow pimg" data-i="${i}"><img src="${esc(urls[p.path] || '')}" alt=""><div class="field" style="flex:1;margin:0"><label for="pa${i}">${L('photoQ', i + 1)}</label><input id="pa${i}" data-k="palt" maxlength="140" value="${esc(p.alt)}" placeholder="${esc(L('photoPh'))}"></div><div class="pbtns">${i ? `<button type="button" class="btn btn-secondary" data-k="cover">${L('useCover')}</button>` : `<span class="cover-tag">${L('isCover')}</span>`}<button type="button" class="btn btn-secondary" data-k="rm-photo">${L('remove')}</button></div></div>`).join('')
}

function fill() {
  $('template').innerHTML = TEMPLATES.map(({ id }) => `<option value="${id}">${esc(getTemplate(id, lang).label)}</option>`).join('')
  $('theme').innerHTML = `<option value="">${L('themeDefault')}</option>` + CLIENT_THEMES.map((t) => `<option value="${t}">${DICT[lang]['theme_' + t] || t}</option>`).join('')
  for (const k of ['template', 'name', 'legal_name', 'vat_id', 'street', 'postal_code', 'city', 'province', 'phone', 'whatsapp', 'email', 'maps_url', 'service_area', 'free_text', 'theme', 'lead_mode', 'base_url']) $(k).value = st[k] ?? ''
  if (st.accent) $('accent').value = st.accent; $('use-accent').checked = !!st.use_accent; $('confirm_all').checked = !!st.confirm_all; $('confirm_owner').checked = !!st.confirm_owner
  siteLangUI(); countryUI(); legalUI()
  $('closed_rest').checked = !!st.closed_rest; waUI(); for (const id of Object.keys(RULES)) check(id)
  hoursUI(); servicesUI(); photosUI(); help()
}
// numero fisso non spuntato (anche salvataggi vecchi): lo diciamo, non presumiamo
const waUI = () => { $('wa_phone').checked = hasWa(); $('wa-hint').hidden = !st.phone.trim() || hasWa() || !!st.whatsapp.trim() }
// scelta a colpo d'occhio: un bozzetto coi colori di ogni tipo di attivita'
function tplCards() {
  // bozzetto del sito che si ottiene: nome, pulsante nel colore del tema e la struttura tipica del settore
  const KIND = { ristorante: 'price', parrucchiere: 'price', artigiano: 'list', 'studio-professionale': 'text', 'studio-medico': 'hours', bnb: 'rooms', freelance: 'links', associazione: 'event', palestra: 'hours', negozio: 'rooms' }
  $('tpl-cards').innerHTML = [...$('template').options].map((o) => { const t = getTemplate(o.value, lang), c = resolveTheme(t.theme), k = KIND[o.value] || 'list', box = `<u style="background:${c.surface};border-color:${c.border}"></u>`; return `<button type="button" data-tpl="${o.value}" aria-pressed="${o.value === st.template}"><span class="mock" aria-hidden="true" style="background:${c.bg};color:${c.fg}"><span class="m-top" style="background:${c.surface}"><b>${esc(t.noun)}</b><i style="background:${c.muted}"></i></span><em style="background:${c.accent}"></em><span class="m-h">${esc(t.servicesTitle)}</span><span class="k k-${k}" style="color:${c.accent}">${box.repeat(k === 'rooms' ? 4 : 3)}</span></span><span>${esc(o.textContent)}</span></button>` }).join('')
}
const help = () => { tplCards(); const t = getTemplate(st.template, lang); $('tpl-help').textContent = t ? L('willAsk', t.ask.join('; ')) : ''; $('services-legend').firstChild.textContent = L('legend4', t.servicesTitle) + ' '; steps() }
const stepNames = () => [L('st_business'), L('st_data'), L('st_hours'), getTemplate(st.template, lang).servicesTitle, L('st_photos'), L('st_look'), L('st_download')]
const siteLangUI = () => { $('site_lang').innerHTML = siteLangs().map((l) => `<option value="${l}" lang="${l}">${LOCALES[l].name}</option>`).join(''); $('site_lang').value = siteLang() }
// campi che cambiano col paese: nome del numero IVA, CAP, provincia, esempio di prefisso
function countryUI() {
  const cc = country(), c = COUNTRIES[cc]
  $('country').innerHTML = COUNTRY_CODES.map((k) => `<option value="${k}">${esc(L('co_' + k))}</option>`).join(''); $('country').value = cc
  document.querySelector('label[for=vat_id]').textContent = cc === 'IT' ? L('vat') : c.vatName || L('vatOther')
  const cap = $('postal_code'); cap.maxLength = c.capLen; cap.inputMode = c.capMode; cap.placeholder = c.capEx
  $('province').closest('.field').hidden = cc !== 'IT'
  $('phone').placeholder = $('whatsapp').placeholder = c.phoneEx
}
// testi statici della pagina nella lingua dell'interfaccia
function applyLang() {
  document.documentElement.lang = lang
  for (const el of document.querySelectorAll('[data-i18n]')) el.innerHTML = L(el.dataset.i18n)
  $('confirm-owner-text').textContent = OWNER_CONFIRM[lang]
  for (const el of document.querySelectorAll('[data-i18n-attr]')) for (const pair of el.dataset.i18nAttr.split(';')) { const [a, k] = pair.split(':'); el.setAttribute(a, L(k)) }
  $('services-legend').firstChild.textContent = L('legend4', L('servicesInitial')) + ' '
  $('ui-lang').innerHTML = LANGS.map((l) => `<option value="${l}" lang="${l}">${LOCALES[l].name}</option>`).join(''); $('ui-lang').value = lang
}
function setLang(l) {
  lang = l; try { localStorage.setItem(LANG_KEY, l) } catch {}
  const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u) }
  document.querySelectorAll('.ferr').forEach((p) => { document.querySelector(`[aria-describedby="${p.id}"]`)?.removeAttribute('aria-invalid'); p.remove() })
  $('msg').innerHTML = ''; applyLang(); fill(); refresh()
}
const steps = () => { $('jump').innerHTML = stepNames().map((n, i) => `<option value="${i}">${i + 1}/7 · ${esc(n)}</option>`).join(''); $('chips').innerHTML = stepNames().map((n, i) => `<button type="button" data-step="${i}">${i + 1}. ${esc(n)}</button>`).join(''); ticks() }
// spunta sui passi gia' compilati
const ticks = () => { const done = [false, !!st.name.trim() && !noContact(), st.hours.some((h) => h.days.length && h.opens && h.closes), st.services.some((s) => s.name.trim()), st.photos.length > 0, false, false]; [...$('chips').children].forEach((b, i) => b.classList.toggle('done', done[i])) }

function refresh() { clearTimeout(timer); timer = setTimeout(async () => { save(); ticks(); await build(); renderReview(renderPreview()) }, 250) }

// foto: ridimensiona a max 1600 px e converte in WebP nel browser
async function addPhoto(file) {
  const bmp = await createImageBitmap(file), sc = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * sc), h = Math.round(bmp.height * sc)
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(bmp, 0, 0, w, h)
  const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.82)); if (!blob) throw new Error(L('errConvert'))
  if (blob.size > 8 * 1024 * 1024) throw new Error(L('errHeavy'))
  let n = 1; while (assets[`assets/foto-${n}.webp`]) n++
  const path = `assets/foto-${n}.webp`; assets[path] = new Uint8Array(await blob.arrayBuffer()); urls[path] = URL.createObjectURL(blob)
  st.photos.push({ path, alt: '', w, h })
}

document.addEventListener('input', (e) => {
  const t = e.target, row = t.closest('[data-i]'), i = row ? +row.dataset.i : -1, k = t.dataset.k
  if (k === 'opens' || k === 'closes') st.hours[i][k] = t.value
  else if (k === 'day') { const d = t.dataset.d, a = st.hours[i].days; t.checked ? a.includes(d) || a.push(d) : a.splice(a.indexOf(d), 1); st.hours[i].days = DAYS.filter((x) => a.includes(x)) }
  else if (k === 'sname') st.services[i].name = t.value; else if (k === 'sdesc') st.services[i].description = t.value; else if (k === 'sprice') st.services[i].price = t.value
  else if (k === 'palt') { st.photos[i].alt = t.value; fieldError(t.id, ''); savePhotos() }
  else if (t.id === 'wa_phone') st.wa_phone = t.checked
  else if (t.id === 'closed_rest') st.closed_rest = t.checked
  else if (t.id === 'use-accent') st.use_accent = t.checked
  else if (t.id === 'confirm_all') st.confirm_all = t.checked
  else if (t.id === 'confirm_owner') st.confirm_owner = t.checked ? new Date().toISOString() : ''
  else if (t.id.startsWith('lg_')) st.legal[t.id.slice(3)] = t.value
  else if (t.id in st && t.id !== 'photos') { st[t.id] = t.value; if (t.id === 'template') { help(); st.theme = '' ; $('theme').value = '' } }
  else return
  $('msg').innerHTML = ''
  if (row && (k === 'day' || k === 'opens' || k === 'closes' || k === 'sname')) row.querySelectorAll('.ferr').forEach((p) => { document.querySelector(`[aria-describedby="${p.id}"]`)?.removeAttribute('aria-invalid'); p.remove() })
  if (['phone', 'whatsapp', 'email'].includes(t.id) && t.value.trim() && $('phone').getAttribute('aria-invalid') && !$('phone').value.trim()) fieldError('phone', '')
  if (['country', 'site_lang', 'is_company'].includes(t.id)) { legalUI() }
  if (t.value.trim?.() && (t.id.startsWith('lg_') || ['is_company', 'complaints_book', 'street', 'city', 'email', 'vat_id', 'phone'].includes(t.id))) fieldError(t.id === 'city' ? 'street' : t.id, '')
  if (['country', 'site_lang'].includes(t.id)) { countryUI(); waUI(); for (const id of ['vat_id', 'postal_code', 'province']) { fieldError(id, ''); check(id) } }
  if (['phone', 'whatsapp', 'wa_phone'].includes(t.id)) waUI()
  if (t.id === 'name' && t.value.trim()) fieldError('name', '')
  else if (t.getAttribute('aria-invalid')) check(t.id)
  refresh()
})
const seen = () => { const f = [...document.querySelectorAll('#form fieldset')]; let i = 0; f.forEach((el, k) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) i = k }); if (document.activeElement !== $('jump')) $('jump').value = i; $('jump-export').hidden = i === 6; [...$('chips').children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')) }
addEventListener('scroll', seen, { passive: true })
$('jump').addEventListener('change', (e) => document.querySelectorAll('#form fieldset')[+e.target.value].scrollIntoView())
document.addEventListener('focusout', (e) => check(e.target.id))
// i link dentro l'anteprima scorrono l'anteprima, non ricaricano l'editor
$('frame').addEventListener('load', () => $('frame').contentDocument?.addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return
  e.preventDefault(); const h = a.getAttribute('href') || ''
  if (h.startsWith('#')) $('frame').contentDocument.getElementById(h.slice(1))?.scrollIntoView()
  else if (/^(privacy|cookie|note-legali)\//.test(h)) showLegal()
}))
function showLegal() {
  if (!site) return goTo('name')
  try { const f = renderSite({ ...site.s, editor_state: undefined }, { mode: 'preview', uiLang: lang }).files; const body = (h) => /<main id="main">([\s\S]*)<\/main>/.exec(h)[1]; $('legal').querySelector('iframe').srcdoc = f['note-legali/index.html'].replace(/<div class="bar-m">.*?<\/div>/, '').replace('</main>', body(f['privacy/index.html']) + body(f['cookie/index.html']) + '</main>'); $('legal').showModal() } catch { goTo('name') }
}
document.addEventListener('click', (e) => {
  const k = e.target.dataset?.k, i = +e.target.closest('[data-i]')?.dataset.i
  const tpl = e.target.closest('[data-tpl]')
  if (tpl) { $('template').value = tpl.dataset.tpl; return void $('template').dispatchEvent(new Event('input', { bubbles: true })) }
  if (e.target.dataset?.step) return void document.querySelectorAll('#form fieldset')[+e.target.dataset.step].scrollIntoView()
  if (e.target.dataset?.goto) return goTo(e.target.dataset.goto)
  if (e.target.id === 'tab-form' || e.target.id === 'tab-preview') return show(e.target.id === 'tab-preview')
  if (e.target.id === 'show-privacy') return showLegal()
  if (e.target.id === 'jump-export') return goTo('confirm_all')
  if (e.target.id === 'add-hours') { st.hours.push({ days: [], opens: '', closes: '' }); hoursUI() }
  else if (e.target.id === 'add-service') { st.services.push({ name: '' }); servicesUI() }
  else if (k === 'rm-hours') { st.hours.splice(i, 1); hoursUI() } else if (k === 'rm-service') { st.services.splice(i, 1); servicesUI() }
  else if (k === 'rm-photo') { const p = st.photos.splice(i, 1)[0]; delete assets[p.path]; URL.revokeObjectURL(urls[p.path]); delete urls[p.path]; photosUI(); savePhotos() }
  else if (k === 'cover') { st.photos.unshift(st.photos.splice(i, 1)[0]); photosUI(); savePhotos() }
  else if (e.target.id === 'reset') { if (confirm(L('confirmReset'))) { st = blank(); for (const p of Object.keys(assets)) delete assets[p]; for (const u of Object.values(urls)) URL.revokeObjectURL(u); savePhotos(); fill(); refresh(); $('msg').innerHTML = '' } return }
  else if (e.target.id === 'export') return doExport()
  else if (e.target.id === 'open-preview') { if (!site) return; const html = $('frame').srcdoc; window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })), '_blank', 'noopener'); return }
  else return
  refresh()
})
$('photos').addEventListener('change', async (e) => {
  for (const f of e.target.files) { try { await addPhoto(f) } catch (err) { $('msg').innerHTML = `<p class="err">${esc(f.name)}: ${esc(err.message)}</p>` } }
  e.target.value = ''; photosUI(); savePhotos(); refresh()
})
$('import').addEventListener('change', async (e) => {
  try { const j = JSON.parse(await e.target.files[0].text()); if (!j.editor_state?.state) throw new Error(L('errFile')); if (st.photos.length && !confirm(L('confirmImport'))) { e.target.value = ''; return } for (const p of Object.keys(assets)) delete assets[p]; for (const u of Object.keys(urls)) { URL.revokeObjectURL(urls[u]); delete urls[u] } st = restore(j.editor_state.state, true); savePhotos(); fill(); $('msg').innerHTML = `<p class="ok">${L('reopened')}</p>`; refresh() } catch (err) { $('msg').innerHTML = `<p class="err">${esc(err.message)}</p>` }
})
async function doExport() {
  // lo ZIP nasce da quello che e' scritto adesso, non dall'anteprima di 250 ms fa
  clearTimeout(timer); save(); await build(); renderReview(renderPreview())
  if (!site) { fieldError('name', L('needName')); return goTo('name') }
  if (noContact()) { fieldError('phone', L('needContact')); return goTo('phone') }
  const half = halfRows()
  if (half.length) { for (const h of half) fieldError(h.id, `${h.msg[0].toUpperCase()}${h.msg.slice(1)}.`); return goTo(half[0].id) }
  if (noAlt().length) { const i = noAlt()[0]; fieldError('pa' + i, L('needAlt')); return goTo('pa' + i) }
  const gaps = legalGaps()
  if (gaps.length) { for (const [id] of gaps) fieldError(id, L('r_legal')); return goTo(gaps[0][0]) }
  try {
    const r = buildExport(site.s, { assets, baseUrl: st.base_url || undefined, lang })
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.zip], { type: 'application/zip' })); a.download = `${L('zipName')}-${site.s.slug}.zip`; document.body.append(a); a.click(); a.remove()
    $('msg').innerHTML = `<p class="ok">${L('downloaded', `${L('zipName')}-${esc(site.s.slug)}.zip`, Object.keys(r.files).length)}</p><p class="phone-only">${L('onPhone')}</p><ol class="steps">${L('steps')}</ol><details class="help"><summary>${L('noHosting')}</summary><ol>${L('noHostingSteps')}</ol></details>${r.warnings.map((w) => `<p class="warn">${esc(w)}</p>`).join('')}`
  } catch (err) { $('msg').innerHTML = `<p class="err">${esc(err.message)}</p>` }
}
$('ui-lang').addEventListener('change', (e) => setLang(e.target.value))
load(); applyLang(); await loadPhotos(); fill(); refresh()
window.__editor = { get site() { return site }, get state() { return st }, get lang() { return lang } } // utile ai test e2e
