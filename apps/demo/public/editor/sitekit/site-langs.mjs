// Unico cancello: una lingua si puo' scegliere per il sito solo se in legal.mjs ha TUTTI i testi (LEGAL[lingua]).
import { LEGAL } from '/editor/sitekit/legal.mjs'
import { LANGS } from '/editor/sitekit/i18n.mjs'

export const hasLegal = (l) => LANGS.includes(l) && Object.hasOwn(LEGAL, l) && Object.keys(LEGAL.it).every((k) => !!LEGAL[l][k])
export const siteLangs = () => LANGS.filter(hasLegal)
