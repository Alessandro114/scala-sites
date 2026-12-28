// Editor nel browser: nessun backend, nessun invio di dati. Stato -> draftSite -> renderSite -> iframe; esporta lo ZIP.
import { TEMPLATES, getTemplate } from '/editor/sitekit/templates.mjs'
import { draftSite } from '/editor/sitekit/draft.mjs'
import { renderSite } from '/editor/sitekit/render.mjs'
import { buildExport, prepareExport } from '/editor/sitekit/export.mjs'
import { CLIENT_THEMES } from '/editor/sitekit/theme.mjs'
import { DAYS, UI } from '/editor/sitekit/i18n.mjs'
import { esc } from '/editor/sitekit/html.mjs'

const THEME_NAMES = { sabbia: 'Sabbia (crema e ruggine)', salvia: 'Salvia (verde)', mare: 'Mare (blu)', terracotta: 'Terracotta (rosso mattone)', grafite: 'Grafite (grigio)', notte: 'Notte (scuro e oro)' }
const $ = (id) => document.getElementById(id)
const KEY = 'scala-sites-editor-v1'
const blank = () => ({ template: 'ristorante', name: '', legal_name: '', vat_id: '', street: '', postal_code: '', city: '', province: '', phone: '', whatsapp: '', wa_phone: null, email: '', maps_url: '', service_area: '', free_text: '', hours: [], closed_rest: false, services: [], theme: '', accent: '', use_accent: false, lead_mode: 'links', base_url: '', confirm_all: false, photos: [] })
let st = blank()
const assets = {}          // 'assets/foto-1.webp' -> Uint8Array
const urls = {}            // 'assets/foto-1.webp' -> object URL (solo anteprima)
let site = null, timer = null

// cellulare italiano (o +39 3..) => si presume WhatsApp; fisso o estero => no, finche' il titolare non spunta la casella
const isMobile = (p) => /^3/.test(String(p || '').replace(/[^\d+]/g, '').replace(/^(\+39|0039)/, ''))
const hasWa = () => st.wa_phone ?? isMobile(st.phone)

// Le foto restano nel browser anche dopo un ricaricamento (IndexedDB)
const idb = (mode, fn) => new Promise((res, rej) => { const o = indexedDB.open(KEY, 1); o.onupgradeneeded = () => o.result.createObjectStore('p'); o.onerror = () => rej(o.error); o.onsuccess = () => { const tx = o.result.transaction('p', mode), r = fn(tx.objectStore('p')); tx.oncomplete = () => { o.result.close(); res(r?.result) }; tx.onerror = () => rej(tx.error) } })
const savePhotos = () => idb('readwrite', (s) => s.put(st.photos.map((p) => ({ ...p, bytes: assets[p.path] })), 'all')).catch(() => {})
async function loadPhotos() {
  const list = await idb('readonly', (s) => s.get('all')).catch(() => null)
  for (const { bytes, ...p } of list || []) { assets[p.path] = bytes; urls[p.path] = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' })); st.photos.push(p) }
}

const load = () => { try { const j = localStorage.getItem(KEY); if (j) st = { ...blank(), ...JSON.parse(j), photos: [] } } catch {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...st, photos: [] })) } catch {} }

function toFacts() {
  const g = st, t = getTemplate(g.template)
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
  if (num(g.street) || num(g.city)) facts.address = { street: num(g.street), postal_code: num(g.postal_code), city: num(g.city), province: num(g.province).toUpperCase(), country: 'IT' }
  if (!facts.hours.length) delete facts.hours
  else if (g.closed_rest) facts.hours_closed = true
  return { facts, t }
}

async function build() {
  const { facts, t } = toFacts()
  if (!facts.name) { site = null; return example(t) }
  const { site: s, notes } = await draftSite({ facts, templateId: st.template })
  s.slug = (s.slug || 'sito').replace(/^-+|-+$/g, '') || 'sito'; if (s.slug.length < 3) s.slug = (s.slug + '-sito').slice(0, 41)
  if (st.theme) s.brand.theme = st.theme
  s.lead = { mode: st.lead_mode }
  if (st.confirm_all) { s.compliance.content_reviewed = true; s.compliance.flags = []; s.seo.indexable = true }
  if (s.compliance.regulated && s.compliance.regulated !== 'none') s.compliance.regulated_ack = st.confirm_all
  s.editor_state = { v: 1, state: { ...st, photos: st.photos.map((p) => ({ path: p.path, alt: p.alt, w: p.w, h: p.h })) } }
  site = { s, notes, facts, t }
}

let sample = ''
async function example(t) {
  const { site: s } = await draftSite({ facts: { name: 'La tua attività', phone: '+39 000 0000000', free_text: 'Qui compare la tua presentazione, scritta con parole tue.' }, templateId: t.id })
  s.slug = 'esempio'
  sample = renderSite(s, { mode: 'preview' }).files['index.html'].replace(/<div class="prev"[^>]*>[^<]*<\/div>/, '<div class="prev">ESEMPIO: scrivi il nome della tua attività</div>').replace(/<mark class="tbv">|<\/mark>|<span class="note"> \([^)]*\)<\/span>/g, '')
}

function renderPreview() {
  $('stale').hidden = true
  if (!site) { $('frame').srcdoc = sample; return null }
  try {
    // senza contatti l'anteprima mostra comunque il sito vero, con un numero di esempio solo qui
    const none = noContact(), s = none ? { ...site.s, business: { ...site.s.business, phone: '+39 000 0000000' } } : site.s
    if (none) { $('stale').textContent = 'Aggiungi telefono, WhatsApp o email: qui vedi un numero di esempio.'; $('stale').hidden = false }
    let html = renderSite({ ...s, editor_state: undefined }, { mode: 'preview' }).files['index.html']
    for (const [p, u] of Object.entries(urls)) html = html.split(`src="${p}"`).join(`src="${u}"`)
    $('frame').srcdoc = html
    return null
  } catch (e) {
    // si tiene l'ultima anteprima valida: un campo sbagliato non deve svuotarla
    if (!$('frame').srcdoc) $('frame').srcdoc = sample
    $('stale').innerHTML = `Anteprima ferma: correggi ${(e.errors || []).map((x) => jump(x.path)).join(', ') || 'i dati'} per aggiornarla.`; $('stale').hidden = false
    return e
  }
}

const FIELD = { 'business.name': ['name', 'Nome dell’attività'], 'business.phone': ['phone', 'Telefono'], 'business.whatsapp': ['whatsapp', 'WhatsApp'], 'business.email': ['email', 'Email'], 'business': ['phone', 'Contatti'], 'business.address.postal_code': ['postal_code', 'CAP'], 'business.address.province': ['province', 'Provincia'], 'business.address.street': ['street', 'Via'], 'business.address.city': ['city', 'Città'] }
// percorso tecnico (es. sections.2.items.0.price) -> [campo del modulo, nome in parole]
function human(path) {
  if (FIELD[path]) return FIELD[path]
  const m = /^sections\.(\d+)(?:\.items\.(\d+))?(?:\.(\w+))?$/.exec(path)
  if (m) {
    const sec = site?.s.sections[+m[1]], it = m[2] != null ? sec?.items?.[+m[2]] : null
    if (sec?.type === 'services' && it) { const k = st.services.findIndex((x) => x.name.trim() === it.name), f = { price: ['sp', 'Prezzo'], description: ['sd', 'Descrizione'], name: ['sn', 'Nome'] }[m[3]] || ['sn', 'Voce']; return [f[0] + k, `${f[1]} di “${it.name}”`] }
    if (sec?.type === 'about') return ['free_text', 'Presentazione']
    if (sec?.type === 'hero') return ['name', m[3] === 'headline' ? 'Titolo principale' : 'Sottotitolo']
    if (sec?.type === 'gallery') return ['pa' + m[2], 'Descrizione della foto ' + (+m[2] + 1)]
    return ['template', 'Contenuto della pagina']
  }
  const h = /^business\.hours\.(\d+)/.exec(path)
  if (h) return ['ho' + h[1], `Orari, fascia ${+h[1] + 1}`]
  return ['template', 'Controllo del sito']
}
const jump = (path) => { const [id, label] = human(path); return `<button type="button" class="linkbtn" data-goto="${id}">${esc(label)}</button>` }
const fromText = (e) => { const m = /^([\w.]+): (.*)$/.exec(e); return m ? `${jump(m[1])}: ${esc(m[2])}` : esc(e) }
// righe compilate a meta': non si scartano in silenzio
function halfRows() {
  const out = []
  st.hours.forEach((h, i) => { if (!h.days.length && !h.opens && !h.closes) return; const add = (id, msg) => out.push({ id, label: `Orari, fascia ${i + 1}`, msg }); if (!h.days.length) add(`day${i}`, 'scegli almeno un giorno'); if (!h.opens) add(`ho${i}`, 'scrivi l’apertura'); if (!h.closes) add(`hc${i}`, 'scrivi la chiusura') })
  st.services.forEach((s, i) => { if (!s.name.trim() && (s.price?.trim() || s.description?.trim())) out.push({ id: 'sn' + i, label: `Voce ${i + 1}`, msg: 'scrivi il nome' }) })
  return out
}
const noContact = () => ![st.phone, st.whatsapp, st.email].some((v) => v.trim())
const noAlt = () => st.photos.map((p, i) => (p.alt.trim() ? null : i)).filter((i) => i != null)

function renderReview(err) {
  const el = $('review'), out = []
  const c = [(st.whatsapp.trim() || (hasWa() && st.phone.trim())) && 'WhatsApp', st.phone.trim() && 'telefono', st.email.trim() && 'email'].filter(Boolean)
  $('contacts').textContent = c.length ? `${c.join(', ')}. I messaggi arrivano direttamente a te, nessun dato passa da noi.` : 'scrivi un telefono o un’email al passo 2.'
  if (!site) return void (el.innerHTML = '<p class="note">Scrivi il nome dell’attività per iniziare.</p>')
  if (err) out.push(`<p class="err">Da correggere:</p><ul>${(err.errors || [{ path: '', msg: err.message }]).map((e) => `<li>${e.path ? jump(e.path) + ': ' : ''}${esc(e.msg)}</li>`).join('')}</ul>`)
  const flags = site.s.compliance.flags
  if (flags.length && !st.confirm_all) out.push(`<p><strong>Ultimo controllo.</strong> Rileggi queste voci: se sono giuste, spunta la casella qui sotto.</p><ul>${flags.map((p) => `<li>${jump(p)}: “${esc(value(p).slice(0, 80))}”</li>`).join('')}</ul>`)
  const notes = site.notes.filter((n) => !n.startsWith('Recensioni'))
  if (notes.length) out.push(`<p><strong>Cosa manca (non lo inventiamo):</strong></p><ul>${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`)
  const p = prepareExport(site.s, { assets, baseUrl: st.base_url || undefined })
  const half = halfRows()
  if (half.length) out.push(`<p class="err">Da completare (o togliere):</p><ul>${half.map((h) => `<li><button type="button" class="linkbtn" data-goto="${h.id}">${h.label}</button>: ${h.msg}</li>`).join('')}</ul>`)
  if (noContact()) out.push('<p class="err">Non si può ancora scaricare: scrivi un <button type="button" class="linkbtn" data-goto="phone">telefono, WhatsApp o email</button>.</p>')
  else if (noAlt().length) out.push(`<p class="err">Non si può ancora scaricare: descrivi ${noAlt().map((i) => `<button type="button" class="linkbtn" data-goto="pa${i}">la foto ${i + 1}</button>`).join(', ')}, oppure toglila.</p>`)
  else if (half.length) {} else if (p.errors.length) out.push(`<p class="err">Non si può ancora scaricare:</p><ul>${p.errors.map((e) => `<li>${fromText(e)}</li>`).join('')}</ul>`)
  else if (st.confirm_all && st.base_url) out.push('<p class="ok">Il sito è pronto da scaricare e Google potrà trovarlo.</p>')
  else out.push('<p>Puoi già scaricare una bozza. Per comparire su Google servono l’indirizzo del sito e la spunta qui sotto.</p>')
  el.innerHTML = out.join('')
}
const value = (path) => { let v = site.s; for (const k of path.split('.')) v = v?.[k]; return String(v ?? '') }

// controllo mentre si scrive: messaggio sotto il campo
const RULES = {
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Scrivi un’email completa, es. nome@dominio.it'],
  phone: [(v) => /^\+?[0-9 ()./-]{6,20}$/.test(v), 'Solo cifre, spazi e +, almeno 6 caratteri'],
  whatsapp: [(v) => /^\+?[0-9 ()./-]{6,20}$/.test(v), 'Solo cifre, spazi e +, almeno 6 caratteri'],
  vat_id: [(v) => /^(IT)?\s?\d{11}$/i.test(v), 'La partita IVA italiana ha 11 cifre'],
  postal_code: [(v) => /^\d{5}$/.test(v), 'Il CAP ha 5 cifre'],
  province: [(v) => /^[A-Za-z]{2}$/.test(v), 'Due lettere, es. RM'],
  base_url: [(v) => /^https:\/\/[^\s]+\.[a-z]{2,}/i.test(v), 'Deve iniziare con https://'],
}
function fieldError(id, msg) {
  const el = $(id); if (!el) return
  $('e-' + id)?.remove()
  if (!msg) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); return }
  el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'e-' + id)
  ;(el.closest('.days') ? el.closest('.days') : el).insertAdjacentHTML('afterend', `<p class="err ferr" id="e-${id}">${esc(msg)}</p>`)
}
const check = (id) => { const r = RULES[id]; if (r) { const v = $(id).value.trim(); fieldError(id, v && !r[0](v) ? r[1] : '') } }
const goTo = (id) => { show(false); const el = $(id); if (!el) return; el.scrollIntoView({ block: 'center' }); el.focus() }
function show(preview) { document.body.classList.toggle('pv', preview); $('tab-form').setAttribute('aria-pressed', !preview); $('tab-preview').setAttribute('aria-pressed', preview); if (preview) scrollTo(0, 0) }

function hoursUI() {
  $('hours').innerHTML = st.hours.map((h, i) => `<div class="hrow" data-i="${i}"><div class="days" role="group" aria-label="Giorni della fascia ${i + 1}">${DAYS.map((d) => `<label><input type="checkbox" data-k="day" ${d === DAYS[0] ? `id="day${i}"` : ''} data-d="${d}" ${h.days.includes(d) ? 'checked' : ''}> ${UI.it.days[d]}</label>`).join('')}</div>
  <div class="times"><div class="field"><label for="ho${i}">Apre</label><input id="ho${i}" type="time" data-k="opens" value="${esc(h.opens)}"></div><div class="field"><label for="hc${i}">Chiude</label><input id="hc${i}" type="time" data-k="closes" value="${esc(h.closes)}"></div><button type="button" class="btn btn-secondary" data-k="rm-hours">Togli</button></div></div>`).join('')
}
function servicesUI() {
  $('services').innerHTML = st.services.map((s, i) => `<div class="srow" data-i="${i}"><div class="field"><label for="sn${i}">Nome</label><input id="sn${i}" data-k="sname" maxlength="80" value="${esc(s.name)}"></div><div class="field"><label for="sd${i}">Descrizione (facoltativa)</label><input id="sd${i}" data-k="sdesc" maxlength="300" value="${esc(s.description || '')}"></div><div class="field"><label for="sp${i}">Prezzo (facoltativo, es. 12 €)</label><input id="sp${i}" data-k="sprice" maxlength="30" value="${esc(s.price || '')}"></div><button type="button" class="btn btn-secondary" data-k="rm-service">Togli</button></div>`).join('')
}
function photosUI() {
  $('photo-list').innerHTML = st.photos.map((p, i) => `<div class="prow pimg" data-i="${i}"><img src="${esc(urls[p.path] || '')}" alt=""><div class="field" style="flex:1;margin:0"><label for="pa${i}">Cosa si vede nella foto ${i + 1}?</label><input id="pa${i}" data-k="palt" maxlength="140" value="${esc(p.alt)}" placeholder="es. La sala"></div><div class="pbtns">${i ? '<button type="button" class="btn btn-secondary" data-k="cover">Usa come copertina</button>' : '<span class="cover-tag">È la copertina</span>'}<button type="button" class="btn btn-secondary" data-k="rm-photo">Togli</button></div></div>`).join('')
}

function fill() {
  $('template').innerHTML = TEMPLATES.map((t) => `<option value="${t.id}">${esc(t.label)}</option>`).join('')
  $('theme').innerHTML = `<option value="">Consigliati per questa attività</option>` + CLIENT_THEMES.map((t) => `<option value="${t}">${THEME_NAMES[t] || t}</option>`).join('')
  for (const k of ['template', 'name', 'legal_name', 'vat_id', 'street', 'postal_code', 'city', 'province', 'phone', 'whatsapp', 'email', 'maps_url', 'service_area', 'free_text', 'theme', 'lead_mode', 'base_url']) $(k).value = st[k] ?? ''
  if (st.accent) $('accent').value = st.accent; $('use-accent').checked = !!st.use_accent; $('confirm_all').checked = !!st.confirm_all
  $('closed_rest').checked = !!st.closed_rest; waUI(); for (const id of Object.keys(RULES)) check(id)
  hoursUI(); servicesUI(); photosUI(); help()
}
// numero fisso non spuntato (anche salvataggi vecchi): lo diciamo, non presumiamo
const waUI = () => { $('wa_phone').checked = hasWa(); $('wa-hint').hidden = !st.phone.trim() || hasWa() || !!st.whatsapp.trim() }
const help = () => { const t = getTemplate(st.template); $('tpl-help').textContent = t ? `Ti chiederemo: ${t.ask.join('; ')}.` : ''; $('services-legend').firstChild.textContent = `4 di 7 · ${t.servicesTitle} `; steps() }
const stepNames = () => ['Attività', 'Dati', 'Orari', getTemplate(st.template).servicesTitle, 'Foto', 'Aspetto', 'Scarica']
const steps = () => { $('jump').innerHTML = stepNames().map((n, i) => `<option value="${i}">${i + 1}/7 · ${esc(n)}</option>`).join(''); $('chips').innerHTML = stepNames().map((n, i) => `<button type="button" data-step="${i}">${i + 1}. ${esc(n)}</button>`).join(''); ticks() }
// spunta sui passi gia' compilati
const ticks = () => { const done = [false, !!st.name.trim() && !noContact(), st.hours.some((h) => h.days.length && h.opens && h.closes), st.services.some((s) => s.name.trim()), st.photos.length > 0, false, false]; [...$('chips').children].forEach((b, i) => b.classList.toggle('done', done[i])) }

function refresh() { clearTimeout(timer); timer = setTimeout(async () => { save(); ticks(); await build(); renderReview(renderPreview()) }, 250) }

// foto: ridimensiona a max 1600 px e converte in WebP nel browser
async function addPhoto(file) {
  const bmp = await createImageBitmap(file), sc = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * sc), h = Math.round(bmp.height * sc)
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(bmp, 0, 0, w, h)
  const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.82)); if (!blob) throw new Error('conversione non riuscita')
  if (blob.size > 8 * 1024 * 1024) throw new Error('foto troppo pesante')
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
  else if (t.id in st && t.id !== 'photos') { st[t.id] = t.value; if (t.id === 'template') { help(); st.theme = '' ; $('theme').value = '' } }
  else return
  $('msg').innerHTML = ''
  if (row && (k === 'day' || k === 'opens' || k === 'closes' || k === 'sname')) row.querySelectorAll('.ferr').forEach((p) => { document.querySelector(`[aria-describedby="${p.id}"]`)?.removeAttribute('aria-invalid'); p.remove() })
  if (['phone', 'whatsapp', 'email'].includes(t.id) && t.value.trim() && $('phone').getAttribute('aria-invalid') && !$('phone').value.trim()) fieldError('phone', '')
  if (['phone', 'whatsapp', 'wa_phone'].includes(t.id)) waUI()
  if (t.id === 'name' && t.value.trim()) fieldError('name', '')
  else if (t.getAttribute('aria-invalid')) check(t.id)
  refresh()
})
const seen = () => { const f = [...document.querySelectorAll('#form fieldset')]; let i = 0; f.forEach((el, k) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) i = k }); if (document.activeElement !== $('jump')) $('jump').value = i; [...$('chips').children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')) }
addEventListener('scroll', seen, { passive: true })
$('jump').addEventListener('change', (e) => document.querySelectorAll('#form fieldset')[+e.target.value].scrollIntoView())
document.addEventListener('focusout', (e) => check(e.target.id))
// i link dentro l'anteprima scorrono l'anteprima, non ricaricano l'editor
$('frame').addEventListener('load', () => $('frame').contentDocument?.addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return
  e.preventDefault(); const h = a.getAttribute('href') || ''
  if (h.startsWith('#')) $('frame').contentDocument.getElementById(h.slice(1))?.scrollIntoView()
  else if (/^(privacy|cookie)\//.test(h)) showLegal()
}))
function showLegal() {
  if (!site) return goTo('name')
  try { const f = renderSite({ ...site.s, editor_state: undefined }, { mode: 'preview' }).files; const body = (h) => /<main id="main">([\s\S]*)<\/main>/.exec(h)[1]; $('legal').querySelector('iframe').srcdoc = f['privacy/index.html'].replace(/<div class="bar-m">.*?<\/div>/, '').replace('</main>', body(f['cookie/index.html']) + '</main>'); $('legal').showModal() } catch { goTo('name') }
}
document.addEventListener('click', (e) => {
  const k = e.target.dataset?.k, i = +e.target.closest('[data-i]')?.dataset.i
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
  else if (e.target.id === 'reset') { if (confirm('Ricominciare da capo? I dati inseriti andranno persi.')) { st = blank(); for (const p of Object.keys(assets)) delete assets[p]; for (const u of Object.values(urls)) URL.revokeObjectURL(u); savePhotos(); fill(); refresh(); $('msg').innerHTML = '' } return }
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
  try { const j = JSON.parse(await e.target.files[0].text()); if (!j.editor_state?.state) throw new Error('file non riconosciuto'); if (st.photos.length && !confirm('Riaprendo un altro sito le foto caricate qui vengono tolte. Continuare?')) { e.target.value = ''; return } for (const p of Object.keys(assets)) delete assets[p]; for (const u of Object.keys(urls)) { URL.revokeObjectURL(urls[u]); delete urls[u] } st = { ...blank(), ...j.editor_state.state, photos: [] }; savePhotos(); fill(); $('msg').innerHTML = '<p class="ok">Sito riaperto. Le foto vanno caricate di nuovo.</p>'; refresh() } catch (err) { $('msg').innerHTML = `<p class="err">${esc(err.message)}</p>` }
})
function doExport() {
  if (!site) { fieldError('name', 'Scrivi il nome dell’attività'); return goTo('name') }
  if (noContact()) { fieldError('phone', 'Scrivi un telefono, WhatsApp o email'); return goTo('phone') }
  const half = halfRows()
  if (half.length) { for (const h of half) fieldError(h.id, `${h.msg[0].toUpperCase()}${h.msg.slice(1)}.`); return goTo(half[0].id) }
  if (noAlt().length) { const i = noAlt()[0]; fieldError('pa' + i, 'Descrivi la foto o toglila'); return goTo('pa' + i) }
  try {
    const r = buildExport(site.s, { assets, baseUrl: st.base_url || undefined })
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.zip], { type: 'application/zip' })); a.download = `sito-${site.s.slug}.zip`; document.body.append(a); a.click(); a.remove()
    $('msg').innerHTML = `<p class="ok">Scaricato: sito-${esc(site.s.slug)}.zip (${Object.keys(r.files).length} file). </p><p class="phone-only"><strong>Sei sul telefono?</strong> Il file è nei Download: mandalo a te stesso via email e continua dal computer.</p><ol class="steps"><li>Estrai lo ZIP sul tuo computer.</li><li>Carica tutti i file nel tuo hosting, o trascina la cartella su Netlify o Cloudflare Pages.</li><li>Apri il tuo indirizzo e controlla il sito. La guida completa è in LEGGIMI-PUBBLICA.txt.</li></ol><details class="help"><summary>Non hai un dominio o un hosting? Ecco come</summary><ol><li>Vai dal computer su app.netlify.com/drop.</li><li>Trascina nella pagina la cartella estratta: il sito va online su un indirizzo gratuito di Netlify (serve creare un account per tenerlo).</li><li>Se vuoi un indirizzo tuo (es. www.tuonome.it), compra il dominio da un registrar e collegalo da Netlify.</li></ol></details>${r.warnings.map((w) => `<p class="warn">${esc(w)}</p>`).join('')}`
  } catch (err) { $('msg').innerHTML = `<p class="err">${esc(err.message)}</p>` }
}
load(); await loadPhotos(); fill(); refresh()
window.__editor = { get site() { return site }, get state() { return st } } // utile ai test e2e
