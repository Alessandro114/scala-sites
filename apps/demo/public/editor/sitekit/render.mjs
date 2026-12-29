// Renderer unico: sito (JSON) -> HTML statico. Zero JavaScript inviato al browser, CSS inline (~3 KB), nessuna risorsa di terzi.
import { esc } from '/editor/sitekit/html.mjs'
import { COUNTRIES, countryOf, intlDigits } from '/editor/sitekit/countries.mjs'
import { UI, DAYS, LOCALES } from '/editor/sitekit/i18n.mjs'
import { resolveTheme, themeVars } from '/editor/sitekit/theme.mjs'
import { buildJsonLd, jsonLdScript } from '/editor/sitekit/jsonld.mjs'
import { cookieHtml, consentText, marketingText, CONSENT_VERSION } from '/editor/sitekit/legal.mjs'
import { validateSite } from '/editor/sitekit/schema.mjs'
import { privacyHtml, noticeHtml } from '/editor/sitekit/legal-paesi.mjs'

const CSS = `*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;font:1rem/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--fg)}
img{max-width:100%;height:auto;display:block}a{color:var(--link)}h1,h2,h3{line-height:1.2;margin:0 0 .5em;overflow-wrap:break-word;hyphens:auto}.legal h1{font-size:clamp(1.5rem,7vw,3rem)}.legal h2,.legal h3{hyphens:manual;font-size:clamp(1.15rem,5.2vw,1.6rem)}h1{font-size:clamp(1.9rem,6vw,3rem)}h2{font-size:clamp(1.4rem,3.5vw,1.9rem)}h3{font-size:1.1rem}p{margin:0 0 1em}
.w{max-width:64rem;margin:0 auto;padding:0 16px}.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;background:var(--surface);padding:12px;z-index:9}
header.top{border-bottom:1px solid var(--border);background:var(--surface)}header.top .w{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;justify-content:space-between;padding-top:8px;padding-bottom:8px}
.brand{font-weight:700;font-size:1.1rem;text-decoration:none;color:var(--fg);min-height:44px;display:inline-flex;align-items:center}nav ul{list-style:none;display:flex;flex-wrap:wrap;gap:0 4px;margin:0;padding:0}nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;text-decoration:none;color:var(--link)}
section{padding:40px 0;border-bottom:1px solid var(--border)}.hero{padding:56px 0;background:var(--surface)}.lead{font-size:1.15rem;color:var(--muted);max-width:40rem}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:10px;font-weight:700;text-decoration:none;border:2px solid var(--accent);background:var(--accent);color:var(--on-accent);font:inherit;font-weight:700;cursor:pointer}.btn.alt{background:transparent;color:var(--link);border-color:var(--accent)}
:focus-visible{outline:3px solid var(--focus);outline-offset:2px}.grid{display:grid;gap:16px;grid-template-columns:1fr}.card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px}.card p{margin:0}.price{font-weight:700;white-space:nowrap}
.gal{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}.gal img{border-radius:10px;width:100%;aspect-ratio:4/3;object-fit:cover}
table{border-collapse:collapse;width:100%;max-width:28rem}th,td{text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid var(--border)}th{font-weight:600}
.tab{padding:4px 18px}.tab table{max-width:none}.tab tr:last-child>*{border-bottom:0}
.tab td{text-align:right;padding-right:0}section:not(.legal) a[href^="tel:"]:not(.btn),section:not(.legal) a[href^="mailto:"]:not(.btn){display:inline-flex;align-items:center;min-height:44px}.m-nav,.m-tel{display:none}
details{border:1px solid var(--border);border-radius:10px;background:var(--surface);margin-bottom:8px}summary{cursor:pointer;min-height:44px;display:flex;align-items:center;padding:0 14px;font-weight:600}details p{padding:0 14px}
.field{margin-bottom:14px}label{display:block;font-weight:600;margin-bottom:4px}input[type=text],input[type=tel],input[type=email],textarea{width:100%;min-height:44px;padding:10px 12px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--fg);font:inherit}textarea{min-height:120px}
.chk{display:flex;gap:10px;align-items:flex-start;min-height:44px}.chk input{width:24px;height:24px;margin-top:4px;flex:none}.chk label{font-weight:400;margin:0;padding:10px 0;flex:1}.hp{position:absolute;left:-9999px;height:0;overflow:hidden}
footer{padding:28px 0;color:var(--muted);font-size:.95rem}footer a{display:inline-flex;align-items:center;min-height:44px;margin-right:24px}.note{font-size:.95rem;color:var(--muted)}
.prev{background:#FDE68A;color:#1F1500;text-align:center;font-weight:700;padding:10px 16px}mark.tbv,mark.tbv .note{background:#FDE68A;color:#1F1500}mark.tbv{border-radius:3px;padding:0 3px}
.hero img{border-radius:14px;width:100%;aspect-ratio:4/3;object-fit:cover;margin-top:24px}section:nth-of-type(even){background:var(--surface)}section:nth-of-type(even) .card,section:nth-of-type(even) details{background:var(--bg)}.bar-m{position:sticky;bottom:0;z-index:5;display:flex;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--border)}.bar-m .btn{flex:1 1 auto;padding:0 6px;text-align:center;white-space:nowrap}
.gal img:only-child{aspect-ratio:16/9;max-height:320px}summary::after{content:"+";margin-left:auto;padding-left:12px;font-size:1.4rem;color:var(--link)}details[open]>summary::after{content:"−"}
@media(max-width:719px){footer a{display:flex;margin-right:0}.hero .lead{margin-bottom:0}header.top nav{display:none}header.top .m-nav{display:block;margin:0;border:0;background:none}.m-nav summary{justify-content:center;min-width:44px;padding:0;font-size:1.5rem;color:var(--link);list-style:none}.m-nav summary::-webkit-details-marker{display:none}.m-nav>summary::after{content:"";width:22px;height:2px;margin:0;padding:0;background:currentColor;box-shadow:0 -7px,0 7px}.m-nav[open]>summary::after{content:"✕";width:auto;height:auto;background:none;box-shadow:none}.m-nav li+li{border-top:1px solid var(--border)}.m-nav a:active{background:var(--bg)}.m-tel a{font-weight:700;font-size:1.05rem}.m-nav ul{position:absolute;left:0;right:0;z-index:8;background:var(--surface);border-bottom:1px solid var(--border);padding:4px 16px 8px;list-style:none;margin:0;box-shadow:0 100vh 0 100vh rgba(0,0,0,.45)}.m-nav a{display:flex;align-items:center;min-height:44px;text-decoration:none}.m-tel{display:block}header.top{position:relative}.top-cta{display:none}.bar-m .btn{font-size:.95rem}header.top .w{gap:0 16px;padding-top:4px;padding-bottom:4px}.has-bar .hero .btns:not(:has(a[href^="#"])){margin:0}.has-bar .hero .btns .btn:not([href^="#"]){display:none}}
@media(min-width:720px){article.card:only-child{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:24px;align-content:center;align-items:baseline}article.card:only-child>h3,article.card:only-child>p{grid-column:1}article.card:only-child>.price{grid-column:2;grid-row:1;font-size:1.25rem}.grid.c2{grid-template-columns:repeat(auto-fit,minmax(20rem,1fr))}.grid.c3{grid-template-columns:repeat(3,1fr)}.hero{padding:72px 0}section:not(.hero) .w>p{max-width:48rem}.hero.pic .w{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.hero img{margin:0}.bar-m{display:none}header.top nav{margin-left:auto}}@media(min-width:900px){section[id]:not(.hero) .w:has(>h2){display:grid;grid-template-columns:17rem minmax(0,1fr);column-gap:32px;align-content:start}section[id]:not(.hero) .w>h2{grid-column:1;grid-row:1/span 9}section[id]:not(.hero) .w>:not(h2){grid-column:2;width:100%}section[id]:not(.hero) th{width:14rem}section[id]:not(.hero) .w>p{max-width:40rem;font-size:1.125rem;padding-top:.3rem}}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`

const mapsLink = (b) => b.geo ? `https://www.openstreetmap.org/?mlat=${b.geo.lat}&mlon=${b.geo.lng}#map=17/${b.geo.lat}/${b.geo.lng}` : b.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([b.address.street, b.address.postal_code, b.address.city].filter(Boolean).join(' '))}` : null
export const hoursRows = (hours, ui) => hours.map((h) => ({ days: h.days.length > 1 && isRange(h.days) ? `${ui.days[h.days[0]]}–${ui.days[h.days.at(-1)]}` : h.days.map((d) => ui.days[d]).join(', '), time: `${h.opens}–${h.closes}` }))
const isRange = (ds) => { const ix = ds.map((d) => DAYS.indexOf(d)); return ix.every((v, i) => i === 0 || v === ix[i - 1] + 1) }

export function renderSite(site, opts = {}) {
  const v = validateSite(site, { lang: opts.uiLang || 'it' })
  if (!v.ok) { const e = new Error('sito non valido: ' + v.errors.map((x) => `${x.path}: ${x.msg}`).join('; ')); e.errors = v.errors; throw e }
  // preview = anteprima privata (noindex, evidenzia "da verificare"); export = file per il dominio del CLIENTE (nessun hosting nostro);
  // live = hosting nostro: disattivato in beta e non necessario nel modello "esporta e pubblica sul tuo dominio".
  const mode = opts.mode || 'preview'
  if (mode === 'live' && !opts.publishEnabled) throw new Error('pubblicazione disattivata (beta chiusa): usare mode "preview" o "export"')
  const ui = UI[site.locale], b = site.business, preview = mode === 'preview'
  // banner e marcatori "da verificare" parlano al titolare: lingua dell'editor, se diversa da quella del sito
  const own = UI[opts.uiLang] || ui
  const formMode = site.lead?.mode === 'form'
  const indexable = !preview && site.seo.indexable === true && site.compliance?.content_reviewed === true && (mode === 'live' || !!opts.baseUrl)
  const flags = new Set(site.compliance?.flags || [])
  const theme = resolveTheme(site.brand?.theme || 'sabbia', site.brand?.accent)
  const base = (opts.baseUrl || '').replace(/\/+$/, '')
  const endpoint = opts.leadEndpoint || `/api/public/sites/${site.id || site.slug}/leads`
  const country = countryOf(b), colon = site.locale === 'fr' ? '\u00a0:' : ':' // in francese i due punti vogliono lo spazio (non separabile)
  const wa = b.whatsapp ? intlDigits(b.whatsapp, country) : null
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(ui.wa_msg + `[${site.slug}]`)}` : null
  // Testo che l'AI ha scritto o che l'utente non ha ancora confermato: in anteprima e' evidenziato "da verificare".
  const f = (path, html) => preview && flags.has(path) ? `<mark class="tbv">${html}<span class="note"> (${own.toVerify})</span></mark>` : html
  const visible = site.sections.filter((s) => s.visible !== false)
  const sid = (s) => `s-${esc(s.id)}`
  const navTypes = new Set(['services', 'gallery', 'reviews', 'hours', 'faq', 'contact', 'request', 'about', 'event', 'links'])
  const title = (s, fallback) => esc(s.title || fallback)

  const ctaBtns = (cta) => {
    const out = []
    const mk = { whatsapp: waHref && `<a class="btn" href="${esc(waHref)}" rel="noopener">${ui.whatsapp}</a>`, call: b.phone && `<a class="btn" href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${ui.call} ${esc(b.phone)}</a>`, request: visible.some((s) => s.type === 'request') && `<a class="btn" href="#s-${esc((merged ? contactSec : visible.find((s) => s.type === 'request')).id)}">${ui.reqTitle}</a>`, directions: mapsLink(b) && `<a class="btn" href="${esc(mapsLink(b))}" rel="noopener">${ui.directions}</a>` }
    const order = [cta || (waHref ? 'whatsapp' : b.phone ? 'call' : 'request'), 'call', 'directions']
    for (const k of order) if (mk[k] && !out.includes(mk[k])) out.push(mk[k])
    return out.slice(0, 2).map((h, i) => i ? h.replace('class="btn"', 'class="btn alt"') : h).join('')
  }

  // Foto di copertina = la prima caricata. Contatti e "Scrivici" con soli link sono una sezione sola (niente pulsanti doppi).
  const cover = visible.find((s) => s.type === 'gallery')?.items?.[0]
  const contactSec = visible.find((s) => s.type === 'contact')
  const merged = !formMode && !!contactSec
  const linkBtns = () => [waHref && `<a class="btn" href="${esc(waHref)}" rel="noopener">${ui.whatsapp}</a>`, b.email && `<a class="btn alt" href="mailto:${esc(b.email)}?subject=${encodeURIComponent(ui.mailSubject + ' ' + b.name)}">${ui.writeEmail}</a>`, b.phone && `<a class="btn alt" href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${ui.call}</a>`].filter(Boolean).join('')
  const closedDays = () => DAYS.filter((d) => !b.hours.some((h) => h.days.includes(d)))

  const R = {
    hero: (s, i) => `<section class="hero${cover ? ' pic' : ''}" id="${sid(s)}"><div class="w"><div><h1>${f(`sections.${i}.headline`, esc(s.headline))}</h1>${s.subheadline ? `<p class="lead">${f(`sections.${i}.subheadline`, esc(s.subheadline))}</p>` : ''}<div class="btns">${ctaBtns(s.cta)}</div>${b.address?.street ? `<p class="note" style="margin:16px 0 0">${[b.address.street, b.address.city].filter(Boolean).map(esc).join(', ')}</p>` : ''}${b.hours?.length ? `<p class="note" style="margin:4px 0 0"><strong>${ui.hours}${colon}</strong> ${[...hoursRows(b.hours, ui).map((r) => `${esc(r.days)} ${esc(r.time)}`), ...(b.hours_closed && closedDays().length ? [`${esc(closedDays().map((d) => ui.days[d]).join(', '))} ${ui.closed.toLowerCase()}`] : [])].join(' · ')}</p>` : ''}${b.phone ? `<p class="note m-tel" style="margin:4px 0 0"><a href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${esc(b.phone)}</a></p>` : ''}</div>${cover ? `<img src="${esc(cover.src)}" alt="${esc(cover.alt)}" width="${cover.width || 640}" height="${cover.height || 480}">` : ''}</div></section>`,
    about: (s, i) => `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.about)}</h2>${String(s.text).split(/\n{2,}/).map((p) => `<p>${f(`sections.${i}.text`, esc(p))}</p>`).join('')}</div></section>`,
    services: (s, i) => `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.services)}</h2><div class="grid c2">${s.items.map((it, j) => `<article class="card"><h3>${f(`sections.${i}.items.${j}.name`, esc(it.name))}</h3>${it.description ? `<p>${f(`sections.${i}.items.${j}.description`, esc(it.description))}</p>` : ''}${it.price ? `<p class="price">${f(`sections.${i}.items.${j}.price`, esc(it.price))}</p>` : ''}</article>`).join('')}</div></div></section>`,
    hours: (s) => b.hours?.length ? `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.hours)}</h2><div class="card tab"><table><caption class="skip">${ui.hours}</caption><tbody>${hoursRows(b.hours, ui).map((r) => `<tr><th scope="row">${esc(r.days)}</th><td>${esc(r.time)}</td></tr>`).join('')}${b.hours_closed && closedDays().length ? `<tr><th scope="row">${esc(closedDays().map((d) => ui.days[d]).join(', '))}</th><td>${ui.closed}</td></tr>` : ''}</tbody></table></div>${b.hours_note ? `<p class="note">${esc(b.hours_note)}</p>` : ''}</div></section>` : '',
    gallery: (s) => s.items?.length > 1 ? `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.gallery)}</h2><div class="gal">${s.items.slice(1).map((it) => `<img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" decoding="async" width="${it.width || 640}" height="${it.height || 480}">`).join('')}</div></div></section>` : '',
    reviews: (s) => s.items?.length ? `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.reviews)}</h2><div class="grid c2">${s.items.map((it) => `<figure class="card" style="margin:0"><blockquote style="margin:0 0 .5em">${esc(it.text)}</blockquote><figcaption class="note">${esc(it.author)} — ${it.source_url ? `<a href="${esc(it.source_url)}" rel="noopener nofollow">${esc(it.source)}</a>` : esc(it.source)}</figcaption></figure>`).join('')}</div></div></section>` : '',
    contact: (s) => `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.contact)}</h2><div class="grid c2"><div>${b.address ? `<p><strong>${ui.address}</strong><br>${[b.address.street, [b.address.postal_code, b.address.city, country === 'IT' && b.address.province ? `(${b.address.province.toUpperCase()})` : ''].filter(Boolean).join(' ')].filter(Boolean).map(esc).join('<br>')}</p>` : ''}${(b.service_area || []).length ? `<p><strong>${ui.area}</strong><br>${esc(b.service_area.join(', '))}</p>` : ''}${mapsLink(b) ? `<p><a class="btn alt" href="${esc(mapsLink(b))}" rel="noopener">${ui.openMap}</a></p>` : ''}</div><div>${b.phone ? `<p><strong>${ui.phone}</strong><br><a href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${esc(b.phone)}</a></p>` : ''}${b.email ? `<p><strong>${ui.email}</strong><br><a href="mailto:${esc(b.email)}">${esc(b.email)}</a></p>` : ''}</div></div>${merged && waHref && visible.some((x) => x.type === 'request') ? `<p class="lead">${ui.linksLead}</p><div class="btns"><a class="btn" href="${esc(waHref)}" rel="noopener">${ui.whatsapp}</a></div>` : ''}</div></section>`,
    map: () => '', // la mappa e' un link nella sezione contatti: nessun iframe, nessuna richiesta a terzi
    faq: (s, i) => `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.faq)}</h2>${s.items.map((it, j) => `<details><summary>${f(`sections.${i}.items.${j}.q`, esc(it.q))}</summary><p>${f(`sections.${i}.items.${j}.a`, esc(it.a))}</p></details>`).join('')}</div></section>`,
    request: (s) => formMode ? `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.reqTitle)}</h2><p class="lead">${ui.reqLead}</p>
<form method="post" action="${esc(endpoint)}" style="max-width:34rem"><input type="hidden" name="consent_version" value="${CONSENT_VERSION}"><input type="hidden" name="site" value="${esc(site.id || site.slug)}">
<div class="hp" aria-hidden="true"><label for="website">${ui.hp}</label><input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></div>
<div class="field"><label for="f-name">${ui.fName}</label><input type="text" id="f-name" name="name" required maxlength="80" autocomplete="name"></div>
<div class="field"><label for="f-phone">${ui.fPhone}</label><input type="tel" id="f-phone" name="phone" maxlength="20" autocomplete="tel"></div>
<div class="field"><label for="f-email">${ui.fEmail}</label><input type="email" id="f-email" name="email" maxlength="120" autocomplete="email"><p class="note" id="need">${ui.fNeedOne}</p></div>
<div class="field"><label for="f-msg">${ui.fMsg}</label><textarea id="f-msg" name="message" required maxlength="1000"></textarea></div>
<div class="chk"><input type="checkbox" id="f-consent" name="consent" value="1" required><label for="f-consent">${esc(consentText(b.name, site.locale))} <a href="privacy/">${ui.privacy}</a></label></div>
<div class="chk"><input type="checkbox" id="f-mkt" name="marketing" value="1"><label for="f-mkt">${esc(marketingText(b.name, site.locale))}</label></div>
<p><button class="btn" type="submit">${ui.fSend}</button></p></form></div></section>` : merged ? '' : `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.reqTitle)}</h2><p class="lead">${ui.linksLead}</p><div class="btns">${linkBtns()}</div></div></section>`,
    event: (s, i) => `<section id="${sid(s)}"><div class="w"><h2>${title(s, ui.event)}</h2><p><strong>${ui.when}${colon}</strong> <time datetime="${esc(s.starts_at)}">${esc(new Date(s.starts_at).toLocaleString(LOCALES[site.locale].tag, { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Rome' }))}</time></p>${s.place ? `<p><strong>${ui.where}${colon}</strong> ${esc(s.place)}</p>` : ''}${s.text ? `<p>${f(`sections.${i}.text`, esc(s.text))}</p>` : ''}</div></section>`,
    links: (s) => `<section id="${sid(s)}"><div class="w"><div class="btns" style="flex-direction:column;max-width:28rem">${s.items.map((it) => `<a class="btn alt" href="${esc(it.url)}" rel="noopener nofollow">${esc(it.label)}</a>`).join('')}</div></div></section>`,
  }
  const body = visible.map((s) => R[s.type](s, site.sections.indexOf(s))).join('\n')
  const nav = visible.filter((s) => navTypes.has(s.type) && !(s.type === 'gallery' && !(s.items?.length > 1)) && !(merged && s.type === 'request') && !(s.type === 'hours' && !b.hours?.length)).map((s) => `<li><a href="#${sid(s)}">${esc(s.title || ui[{ services: 'services', gallery: 'gallery', reviews: 'reviews', hours: 'hours', faq: 'faq', contact: 'contact', request: 'reqTitle', about: 'about', event: 'event', links: 'contact' }[s.type]])}</a></li>`).join('')
  const reg = site.compliance?.regulated
  const disclaimer = reg === 'health' ? ui.disclaimerMed : reg === 'legal' || reg === 'finance' ? ui.disclaimerPro : ''
  const vat = site.compliance?.controller?.vat_id || b.vat_id
  // nome nazionale del numero IVA; Italia e "altro" tengono l'etichetta nella lingua del sito
  const vatLabel = country === 'IT' || country === 'XX' ? ui.vat : COUNTRIES[country].vatName
  const canonical = base ? `${base}/` : ''
  const notice = noticeHtml(site), noticeTitle = /<h1>(.*?)<\/h1>/.exec(notice)[1]
  const robots = indexable ? 'index,follow' : 'noindex,nofollow'
  const favicon = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${theme.accent}"/><text x="16" y="23" font-family="system-ui,sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${theme.onAccent}">${esc(String(b.name).trim().charAt(0).toUpperCase())}</text></svg>`)
  const bar = [b.phone && `<a class="btn" href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${ui.call}</a>`, waHref && `<a class="btn" href="${esc(waHref)}" rel="noopener">WhatsApp</a>`, mapsLink(b) && `<a class="btn alt" href="${esc(mapsLink(b))}" rel="noopener">${ui.directions}</a>`].filter(Boolean).join('')
  // Azione in evidenza nell'intestazione (computer); sul telefono c'e' gia' la barra in basso.
  const topCta = waHref ? `<a class="btn top-cta" href="${esc(waHref)}" rel="noopener">WhatsApp</a>` : b.phone ? `<a class="btn top-cta" href="tel:${esc(b.phone.replace(/[^\d+]/g, ''))}">${ui.call}</a>` : ''
  const page = (inner, { t, d, path = '' } = {}) => `<!doctype html>
<html lang="${site.locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t || site.seo.title)}</title><meta name="description" content="${esc(d || site.seo.description)}"><meta name="robots" content="${robots}">
${canonical && indexable ? `<link rel="canonical" href="${esc(canonical + path)}">` : ''}<meta property="og:title" content="${esc(t || site.seo.title)}"><meta property="og:description" content="${esc(d || site.seo.description)}"><meta property="og:type" content="website"><meta property="og:locale" content="${LOCALES[site.locale].og}">
${cover && canonical && indexable ? `<meta property="og:image" content="${esc(canonical + cover.src)}">` : ''}<link rel="icon" href="${favicon}"><meta name="color-scheme" content="${theme.scheme}"><style>:root{${themeVars(theme)}}${CSS}</style>${path === '' ? jsonLdScript(buildJsonLd(site, canonical || undefined)) : ''}</head>
<body${bar ? ' class="has-bar"' : ''}>${preview ? `<div class="prev" role="status"${own === ui ? '' : ` lang="${opts.uiLang}"`}>${own.preview}</div>` : ''}<a class="skip" href="#main">${ui.skip}</a>
<header class="top"><div class="w"><a class="brand" href="${path ? '../' : './'}">${esc(b.name)}</a><nav aria-label="${ui.menu}"><ul>${path ? '' : nav}</ul></nav>${path || !nav ? '' : `<details class="m-nav"><summary aria-label="${ui.menu}"></summary><ul>${nav}</ul></details>`}${path ? '' : topCta}</div></header>
<main id="main">${inner}</main>
<footer><div class="w">${disclaimer ? `<p>${disclaimer}</p>` : ''}<p>${esc(site.compliance?.controller?.name || b.legal_name || b.name)}${vat ? ` — ${vatLabel} ${esc(vat)}` : ''}${b.address && (b.address.street || b.address.city) ? `<br>${[b.address.street, b.address.city].filter(Boolean).map(esc).join(', ')}` : ''}</p>
<p><a href="${path ? '../' : ''}note-legali/">${noticeTitle}</a><a href="${path ? '../' : ''}privacy/">${ui.privacy}</a><a href="${path ? '../' : ''}cookie/">${ui.cookies}</a>${opts.mode === 'export' && !opts.reportUrl ? '' : `<a href="${esc(opts.reportUrl || '/segnala/')}?site=${esc(site.slug)}" rel="nofollow">${ui.report}</a>`}${site.brand?.badge === false && opts.allowRemoveBadge ? '' : `<a href="https://get-scala.com/?ref=site-${esc(site.slug)}" rel="nofollow noopener">${ui.madeWith}</a>`}</p></div></footer>${bar ? `<div class="bar-m">${bar}</div>` : ''}</body></html>`

  const files = {
    'index.html': page(body),
    'privacy/index.html': page(`<section class="legal"><div class="w">${privacyHtml(site, formMode)}</div></section>`, { t: `${ui.privacy} — ${b.name}`, d: ui.privacy, path: 'privacy/' }),
    'note-legali/index.html': page(`<section class="legal"><div class="w">${notice}</div></section>`, { t: `${noticeTitle} — ${b.name}`, d: noticeTitle, path: 'note-legali/' }),
    'cookie/index.html': page(`<section class="legal"><div class="w">${cookieHtml(site.locale)}</div></section>`, { t: `${ui.cookies} — ${b.name}`, d: ui.cookies, path: 'cookie/' }),
    'robots.txt': indexable && base ? `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n',
    '_headers': `/*\n  X-Robots-Tag: ${robots}\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; form-action ${formMode ? "'self' " + (endpoint.startsWith('http') ? new URL(endpoint).origin : '') : "'none'"}; base-uri 'none'; frame-ancestors 'none'\n`,
  }
  if (indexable && base) files['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${esc(base)}/</loc></url><url><loc>${esc(base)}/note-legali/</loc></url><url><loc>${esc(base)}/privacy/</loc></url></urlset>\n`
  return { files, meta: { indexable, mode, theme: site.brand?.theme || 'sabbia', bytes: new TextEncoder().encode(files['index.html']).length } }
}
