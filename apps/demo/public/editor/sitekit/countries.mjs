// Regole per paese dell'attivita': CAP, nome/formato del numero IVA, prefisso telefonico, cellulari (per presumere WhatsApp).
// Un sito senza paese e' italiano. 'XX' = altro paese: nessun formato imposto, il prefisso va scritto a mano.
export const COUNTRIES = {
  IT: { dial: '39', cap: /^\d{5}$/, capErr: 'cap5', capLen: 5, capMode: 'numeric', capEx: '', vatName: 'Partita IVA', vat: /^(IT)?\s?\d{11}$/i, mobile: /^3/, phoneEx: '+39 333 000 0000' },
  ES: { dial: '34', cap: /^\d{5}$/, capErr: 'cap5', capLen: 5, capMode: 'numeric', capEx: '28001', vatName: 'NIF/CIF', vat: /^(ES)?\s?[A-Z0-9]\d{7}[A-Z0-9]$/i, mobile: /^[67]/, phoneEx: '+34 600 000 000' },
  PT: { dial: '351', cap: /^\d{4}-\d{3}$/, capErr: 'capPT', capLen: 8, capMode: 'text', capEx: '1000-001', vatName: 'NIF', vat: /^(PT)?\s?\d{9}$/i, mobile: /^9[1236]/, phoneEx: '+351 910 000 000' },
  DE: { dial: '49', trunk: true, cap: /^\d{5}$/, capErr: 'cap5', capLen: 5, capMode: 'numeric', capEx: '10115', vatName: 'USt-IdNr.', vat: /^(DE)?\s?\d{9}$/i, mobile: /^1[567]/, phoneEx: '+49 151 00000000' },
  AT: { dial: '43', trunk: true, cap: /^\d{4}$/, capErr: 'cap4', capLen: 4, capMode: 'numeric', capEx: '1010', vatName: 'UID', vat: /^(AT)?\s?U\d{8}$/i, mobile: /^6[5-9]/, phoneEx: '+43 660 0000000' },
  FR: { dial: '33', trunk: true, cap: /^\d{5}$/, capErr: 'cap5', capLen: 5, capMode: 'numeric', capEx: '75001', vatName: 'N° TVA', vat: /^(FR)?\s?[0-9A-Z]{2}\s?\d{3}\s?\d{3}\s?\d{3}$/i, mobile: /^[67]/, phoneEx: '+33 6 00 00 00 00' },
  GB: { dial: '44', trunk: true, cap: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i, capErr: 'capGB', capLen: 8, capMode: 'text', capEx: 'SW1A 1AA', vatName: 'VAT number', vat: /^(GB)?\s?(\d{3}\s?\d{4}\s?\d{2}(\s?\d{3})?|(GD|HA)\d{3})$/i, mobile: /^7[1-57-9]/, phoneEx: '+44 7700 900000' },
  XX: { dial: '', cap: null, capLen: 12, capMode: 'text', capEx: '', vatName: '', vat: null, mobile: null, phoneEx: '+…' },
}
export const COUNTRY_CODES = Object.keys(COUNTRIES)
export const LANG_COUNTRY = { it: 'IT', es: 'ES', pt: 'PT', de: 'DE', en: 'GB', fr: 'FR' }
export const countryOf = (business) => { const c = String(business?.country || business?.address?.country || 'IT').toUpperCase(); return Object.hasOwn(COUNTRIES, c) ? c : 'XX' }

// numero come scritto -> { d: cifre, intl: true se ha gia' il prefisso internazionale }
function parse(p, c) {
  let s = String(p || '')
  if (c.trunk && /^\s*(\+|00)/.test(s)) s = s.replace('(0)', '') // "+44 (0)7700..." : lo zero nazionale non si compone
  const d = s.replace(/[^\d+]/g, '')
  if (d.startsWith('+')) return { d: d.slice(1), intl: true }
  if (d.startsWith('00')) return { d: d.slice(2), intl: true }
  return { d: c.trunk ? d.replace(/^0/, '') : d, intl: false }
}
// Cifre internazionali senza "+" (per wa.me). null = non si puo' sapere il prefisso.
export function intlDigits(p, country = 'IT') {
  const c = COUNTRIES[country], { d, intl } = parse(p, c)
  return !d ? null : intl ? d : c.dial ? c.dial + d : null
}
export function e164(p, country = 'IT') {
  if (!String(p || '').replace(/[^\d+]/g, '')) return undefined
  const full = intlDigits(p, country)
  return full ? '+' + full : parse(p, COUNTRIES[country]).d
}
// Cellulare del paese (o col suo prefisso) => si presume WhatsApp. Fisso, estero o paese "altro" => no.
export function isMobile(p, country = 'IT') {
  const c = COUNTRIES[country]; if (!c.mobile) return false
  const { d, intl } = parse(p, c)
  if (intl && !d.startsWith(c.dial)) return false
  return c.mobile.test(intl ? d.slice(c.dial.length) : d)
}
