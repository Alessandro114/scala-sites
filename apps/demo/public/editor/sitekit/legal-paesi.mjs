// Aggiunta a legal.mjs (versione SITES-legal-6-lingue-29DIC): informativa completata, note legali per paese, autorità.
// MODELLI, non parere legale: li fa validare un professionista. Il PAESE dell'attività decide pagina e autorità; la LINGUA del sito decide le parole.
import { esc } from '/editor/sitekit/html.mjs'
import { LEGAL, RETENTION_MONTHS } from '/editor/sitekit/legal.mjs'
import { COUNTRIES, countryOf as businessCountry } from '/editor/sitekit/countries.mjs'

// Stessa regola del sito (countries.mjs): senza paese = IT, 'XX' = altro. Il paese del titolare, se indicato, prevale.
export const countryOf = (site) => businessCountry(site.compliance?.controller?.country ? { country: site.compliance.controller.country } : site.business)

export const AUTHORITY = {
  IT: ['Garante per la protezione dei dati personali', 'https://www.garanteprivacy.it/'],
  ES: ['Agencia Española de Protección de Datos (AEPD)', 'https://www.aepd.es/'],
  PT: ['Comissão Nacional de Proteção de Dados (CNPD)', 'https://www.cnpd.pt/'],
  DE: ['Datenschutzaufsichtsbehörde des Bundeslandes', 'https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html'],
  AT: ['Österreichische Datenschutzbehörde', 'https://www.dsb.gv.at/'],
  FR: ['Commission nationale de l\u2019informatique et des libertés (CNIL)', 'https://www.cnil.fr/'],
  GB: ['Information Commission (ICO)', 'https://ico.org.uk/'],
}

const P = {
  it: {
    form2: 'Come prova del consenso registriamo la versione e un\u2019impronta del testo che hai accettato, la data, un indirizzo IP <strong>troncato</strong> (ultimi bit azzerati) e un\u2019impronta (SHA-256) dell\u2019identificativo del tuo browser (user agent).',
    retention: (m) => `Le richieste sono conservate per ${m} mesi dall\u2019invio, poi cancellate. Le prove di consenso per lo stesso periodo.`,
    hRequired: 'Dati obbligatori e facoltativi',
    required: 'Per inviare il modulo servono nome, messaggio, almeno uno tra telefono ed email e la casella di accettazione: senza, non possiamo risponderti. La casella per novità e offerte è facoltativa.',
    rights: 'Accesso, rettifica, cancellazione, limitazione, portabilità, revoca del consenso: scrivi al contatto privacy qui sopra.',
    complain: (a) => `Puoi proporre reclamo presso questa autorità: ${a}, oppure all\u2019autorità del paese in cui vivi o lavori.`, anyAuth: 'l\u2019autorità di protezione dei dati del tuo paese',
    hObject: 'Diritto di opposizione',
    object: 'Puoi opporti in qualsiasi momento, per motivi legati alla tua situazione particolare, ai trattamenti basati sul legittimo interesse. Alle comunicazioni promozionali puoi opporti sempre, senza dare motivi.',
    notice: 'Note legali', f: { name: 'Titolare del sito', legal_form: 'Forma giuridica', address: 'Sede', email: 'Email', phone: 'Telefono', vat_id: 'P. IVA / codice fiscale', representative: 'Rappresentante legale', register_name: 'Registro', register_number: 'Numero di iscrizione', share_capital: 'Capitale sociale', supervisory_authority: 'Autorità di vigilanza', profession_info: 'Professione regolamentata (ordine, titolo, norme)', publication_director: 'Direttore della pubblicazione', host_name: 'Hosting', host_address: 'Indirizzo dell\u2019hosting', host_phone: 'Telefono dell\u2019hosting', liquidation: 'Stato di liquidazione', adr_entity: 'Organismo di risoluzione delle controversie', adr_url: 'Sito dell\u2019organismo' }, todo: 'da compilare',
  },
  en: {
    form2: 'As proof of consent we record the version and a fingerprint of the text you accepted, the date, a <strong>truncated</strong> IP address (last bits set to zero) and a fingerprint (SHA-256) of your browser identifier (user agent).',
    retention: (m) => `Enquiries are kept for ${m} months from the date you send them, then deleted. Proof of consent is kept for the same period.`,
    hRequired: 'Required and optional data',
    required: 'To send the form we need your name, your message, at least one of phone number or email, and the consent box: without them we cannot reply to you. The box for news and offers is optional.',
    rights: 'Access, rectification, erasure, restriction, portability, withdrawal of consent: write to the privacy contact above.',
    complain: (a) => `You can lodge a complaint with this authority: ${a}, or with the authority of the country where you live or work.`, anyAuth: 'the data protection authority of your country',
    hObject: 'Right to object',
    object: 'You can object at any time, on grounds relating to your particular situation, to processing based on legitimate interest. You can always object to promotional messages, without giving reasons.',
    notice: 'Legal information', f: { name: 'Website owner', legal_form: 'Legal form', address: 'Address', email: 'Email', phone: 'Phone', vat_id: 'VAT / tax number', representative: 'Legal representative', register_name: 'Register', register_number: 'Registration number', share_capital: 'Share capital', supervisory_authority: 'Supervisory authority', profession_info: 'Regulated profession (body, title, rules)', publication_director: 'Publication director', host_name: 'Hosting provider', host_address: 'Hosting provider address', host_phone: 'Hosting provider phone', liquidation: 'Liquidation status', adr_entity: 'Dispute resolution body', adr_url: 'Dispute resolution website' }, todo: 'to be completed',
  },
  es: {
    form2: 'Como prueba del consentimiento registramos la versión y una huella del texto que has aceptado, la fecha, una dirección IP <strong>truncada</strong> (últimos bits puestos a cero) y una huella (SHA-256) del identificador de tu navegador (user agent).',
    retention: (m) => `Las solicitudes se conservan durante ${m} meses desde su envío y después se eliminan. Las pruebas de consentimiento, durante el mismo periodo.`,
    hRequired: 'Datos obligatorios y opcionales',
    required: 'Para enviar el formulario necesitamos tu nombre, el mensaje, al menos un teléfono o un correo electrónico y la casilla de aceptación: sin ellos no podemos responderte. La casilla de novedades y ofertas es opcional.',
    rights: 'Acceso, rectificación, supresión, limitación, portabilidad y retirada del consentimiento: escribe al contacto de privacidad indicado arriba.',
    complain: (a) => `Puedes presentar una reclamación ante esta autoridad: ${a}, o ante la autoridad del país en el que vivas o trabajes.`, anyAuth: 'la autoridad de protección de datos de tu país',
    hObject: 'Derecho de oposición',
    object: 'Puedes oponerte en cualquier momento, por motivos relacionados con tu situación particular, a los tratamientos basados en el interés legítimo. A las comunicaciones promocionales puedes oponerte siempre, sin dar motivos.',
    notice: 'Aviso legal', f: { name: 'Titular del sitio', legal_form: 'Forma jurídica', address: 'Domicilio', email: 'Correo electrónico', phone: 'Teléfono', vat_id: 'NIF', representative: 'Representante legal', register_name: 'Registro', register_number: 'Número de inscripción', share_capital: 'Capital social', supervisory_authority: 'Autoridad de supervisión', profession_info: 'Profesión regulada (colegio, título, normas)', publication_director: 'Director de la publicación', host_name: 'Alojamiento', host_address: 'Dirección del alojamiento', host_phone: 'Teléfono del alojamiento', liquidation: 'Estado de liquidación', adr_entity: 'Entidad de resolución de litigios', adr_url: 'Sitio de la entidad' }, todo: 'por completar',
  },
  pt: {
    form2: 'Como prova do consentimento registamos a versão e uma impressão digital do texto que aceitou, a data, um endereço IP <strong>truncado</strong> (últimos bits a zero) e uma impressão digital (SHA-256) do identificador do seu navegador (user agent).',
    retention: (m) => `Os pedidos são conservados durante ${m} meses a contar do envio e depois eliminados. As provas de consentimento, pelo mesmo período.`,
    hRequired: 'Dados obrigatórios e facultativos',
    required: 'Para enviar o formulário precisamos do nome, da mensagem, de pelo menos um telefone ou e-mail e da caixa de aceitação: sem eles não podemos responder-lhe. A caixa das novidades e ofertas é facultativa.',
    rights: 'Acesso, retificação, apagamento, limitação, portabilidade e retirada do consentimento: escreva para o contacto de privacidade acima.',
    complain: (a) => `Pode apresentar reclamação junto desta autoridade: ${a}, ou junto da autoridade do país onde vive ou trabalha.`, anyAuth: 'a autoridade de proteção de dados do seu país',
    hObject: 'Direito de oposição',
    object: 'Pode opor-se a qualquer momento, por motivos relacionados com a sua situação particular, aos tratamentos baseados no interesse legítimo. Às comunicações promocionais pode opor-se sempre, sem indicar motivos.',
    notice: 'Informação legal', f: { name: 'Titular do site', legal_form: 'Forma jurídica', address: 'Morada / sede', email: 'E-mail', phone: 'Telefone', vat_id: 'NIF / NIPC', representative: 'Representante legal', register_name: 'Conservatória do registo', register_number: 'Número de matrícula', share_capital: 'Capital social', supervisory_authority: 'Autoridade de supervisão', profession_info: 'Profissão regulamentada (ordem, título, normas)', publication_director: 'Diretor da publicação', host_name: 'Alojamento', host_address: 'Morada do alojamento', host_phone: 'Telefone do alojamento', liquidation: 'Estado de liquidação', adr_entity: 'Entidade de resolução alternativa de litígios', adr_url: 'Site da entidade' }, todo: 'a preencher',
  },
  de: {
    form2: 'Als Nachweis der Einwilligung speichern wir die Version und einen Prüfwert des von Ihnen akzeptierten Textes, das Datum, eine <strong>gekürzte</strong> IP-Adresse (letzte Bits auf null gesetzt) und einen Prüfwert (SHA-256) der Kennung Ihres Browsers (User Agent).',
    retention: (m) => `Anfragen werden ${m} Monate ab dem Absenden gespeichert und danach gelöscht. Einwilligungsnachweise für denselben Zeitraum.`,
    hRequired: 'Pflichtangaben und freiwillige Angaben',
    required: 'Zum Absenden des Formulars benötigen wir Ihren Namen, Ihre Nachricht, mindestens eine Telefonnummer oder E-Mail-Adresse und das Häkchen zur Zustimmung: Ohne diese Angaben können wir Ihnen nicht antworten. Das Kästchen für Neuigkeiten und Angebote ist freiwillig.',
    rights: 'Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf der Einwilligung: Schreiben Sie an den oben genannten Datenschutzkontakt.',
    complain: (a) => `Sie können Beschwerde einlegen bei: ${a} oder bei der Behörde des Landes, in dem Sie wohnen oder arbeiten.`, anyAuth: 'Datenschutzaufsichtsbehörde Ihres Landes',
    hObject: 'Widerspruchsrecht',
    object: 'Sie können der Verarbeitung auf Grundlage des berechtigten Interesses jederzeit aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben. Werbemitteilungen können Sie jederzeit ohne Angabe von Gründen widersprechen.',
    notice: 'Anbieterangaben', f: { name: 'Anbieter', legal_form: 'Rechtsform', address: 'Anschrift', email: 'E-Mail', phone: 'Telefon', vat_id: 'USt-IdNr.', representative: 'Vertretungsberechtigte Person', register_name: 'Register / Registergericht', register_number: 'Registernummer', share_capital: 'Stammkapital', supervisory_authority: 'Aufsichtsbehörde', profession_info: 'Reglementierter Beruf (Kammer, Berufsbezeichnung, Regelungen)', publication_director: 'Verantwortlich für die Veröffentlichung', host_name: 'Hosting-Anbieter', host_address: 'Anschrift des Hosting-Anbieters', host_phone: 'Telefon des Hosting-Anbieters', liquidation: 'Liquidationsstatus', adr_entity: 'Schlichtungsstelle', adr_url: 'Website der Schlichtungsstelle' }, todo: 'noch auszufüllen',
  },
  fr: {
    form2: 'Comme preuve du consentement, nous enregistrons la version et une empreinte du texte que vous avez accepté, la date, une adresse IP <strong>tronquée</strong> (derniers bits mis à zéro) et une empreinte (SHA-256) de l\u2019identifiant de votre navigateur (user agent).',
    retention: (m) => `Les demandes sont conservées pendant ${m} mois à compter de leur envoi, puis supprimées. Les preuves de consentement pendant la même durée.`,
    hRequired: 'Données obligatoires et facultatives',
    required: 'Pour envoyer le formulaire, nous avons besoin de votre nom, de votre message, d\u2019au moins un numéro de téléphone ou un e-mail et de la case d\u2019acceptation : sans ces éléments, nous ne pouvons pas vous répondre. La case pour les actualités et les offres est facultative.',
    rights: 'Accès, rectification, effacement, limitation, portabilité, retrait du consentement : écrivez au contact pour la confidentialité indiqué ci-dessus. Vous pouvez aussi définir des directives sur le sort de vos données après votre décès.',
    complain: (a) => `Vous pouvez introduire une réclamation auprès de : ${a}, ou auprès de l\u2019autorité du pays où vous vivez ou travaillez.`, anyAuth: 'l\u2019autorité de protection des données de votre pays',
    hObject: 'Droit d\u2019opposition',
    object: 'Vous pouvez vous opposer à tout moment, pour des raisons tenant à votre situation particulière, aux traitements fondés sur l\u2019intérêt légitime. Vous pouvez toujours vous opposer aux communications promotionnelles, sans avoir à vous justifier.',
    notice: 'Mentions légales', f: { name: 'Éditeur du site', legal_form: 'Forme juridique', address: 'Adresse / siège social', email: 'E-mail', phone: 'Téléphone', vat_id: 'N° TVA', representative: 'Représentant légal', register_name: 'Registre (RCS / RNE)', register_number: 'Numéro d\u2019immatriculation', share_capital: 'Capital social', supervisory_authority: 'Autorité de contrôle ou d\u2019autorisation', profession_info: 'Profession réglementée (ordre, titre, règles)', publication_director: 'Directeur de la publication', host_name: 'Hébergeur', host_address: 'Adresse de l\u2019hébergeur', host_phone: 'Téléphone de l\u2019hébergeur', liquidation: 'État de liquidation', adr_entity: 'Médiateur ou organisme de règlement des litiges', adr_url: 'Site de cet organisme' }, todo: 'à compléter',
  },
}

const pick = (l) => (P[l] ? l : 'it')

// Etichetta dell'identificativo fiscale: segue il PAESE dell'attività, come nel piè di pagina; per IT e «altro» la lingua.
export const vatLabel = (site, locale = site.locale) => { const k = countryOf(site); return k === 'ES' ? 'NIF' : k === 'IT' || k === 'XX' ? LEGAL[pick(locale)].vat : COUNTRIES[k].vatName }

// Conferma che l'editor chiede al titolare prima di pubblicare (al posto dell'avviso sul sito).
export const OWNER_CONFIRM = {
  it: 'L\u2019informativa privacy e le note legali sono modelli generati automaticamente. Le ho lette, ho controllato i miei dati e le pubblico sotto la mia responsabilità.',
  en: 'The privacy notice and legal information are automatically generated templates. I have read them, checked my details and I publish them under my own responsibility.',
  es: 'La política de privacidad y el aviso legal son modelos generados automáticamente. Los he leído, he comprobado mis datos y los publico bajo mi responsabilidad.',
  pt: 'A política de privacidade e a informação legal são modelos gerados automaticamente. Li-os, verifiquei os meus dados e publico-os sob a minha responsabilidade.',
  de: 'Die Datenschutzerklärung und die Anbieterangaben sind automatisch erstellte Vorlagen. Ich habe sie gelesen, meine Angaben geprüft und veröffentliche sie in eigener Verantwortung.',
  fr: 'La politique de confidentialité et les mentions légales sont des modèles générés automatiquement. Je les ai lus, j\u2019ai vérifié mes informations et je les publie sous ma responsabilité.',
}

// Campi che l'editor deve chiedere al titolare, oltre a country e is_company (entrambi obbligatori).
export const FIELD_ORDER = Object.keys(P.it.f)
export function fieldsFor(country, isCompany = false) {
  const required = ['name', 'address', 'email']
  const optional = ['phone', 'vat_id', 'register_name', 'register_number', 'supervisory_authority', 'profession_info']
  const company = isCompany ? ['legal_form', 'representative', 'share_capital', 'liquidation'] : []
  if (country === 'IT') { required.push('vat_id'); if (isCompany) required.push('register_name', 'register_number'); }
  if (country === 'ES') required.push('vat_id')
  if (country === 'PT') { required.push('vat_id'); if (isCompany) required.push('legal_form', 'register_name', 'register_number'); optional.push('adr_entity', 'adr_url') }
  if (country === 'DE' || country === 'AT') { if (isCompany) required.push('legal_form', 'representative') }
  if (country === 'FR') { required.push('phone', 'publication_director', 'host_name', 'host_address', 'host_phone'); if (isCompany) required.push('legal_form', 'share_capital') }
  if (country === 'GB' && isCompany) required.push('register_name', 'register_number')
  const req = [...new Set(required)]
  return { required: req, optional: [...new Set([...optional, ...company])].filter((k) => !req.includes(k)) }
}

function values(site) {
  const c = site.compliance?.controller || {}, b = site.business, a = b.address
  const addr = c.address || (a ? [a.street, [a.postal_code, a.city].filter(Boolean).join(' '), a.province && countryOf(site) === 'IT' ? `(${a.province.toUpperCase()})` : ''].filter(Boolean).join(', ') : '')
  return { ...c, name: c.name || b.legal_name || b.name, address: addr, vat_id: c.vat_id || b.vat_id, email: c.email || b.email, phone: c.phone || b.phone }
}

// Se non è vuoto, l'editor NON deve permettere la pubblicazione.
export function missingFields(site) {
  const v = values(site)
  return fieldsFor(countryOf(site), !!v.is_company).required.filter((k) => !v[k])
}

export function noticeHtml(site, locale = site.locale) {
  const t = P[pick(locale)], v = values(site), country = countryOf(site)
  const native = { DE: 'Impressum', AT: 'Impressum', FR: 'Mentions légales', ES: 'Aviso legal' }[country]
  const title = !native || native === t.notice ? t.notice : `${t.notice} (${native})`
  const { required, optional } = fieldsFor(country, !!v.is_company)
  const rows = FIELD_ORDER.filter((k) => required.includes(k) || (optional.includes(k) && v[k]))
    .map((k) => `<p><strong>${k === 'vat_id' ? vatLabel(site, locale) : t.f[k]}</strong><br>${v[k] ? esc(String(v[k])) : `[${t.todo}]`}</p>`).join('\n')
  // Livro de Reclamações: solo PT e solo se il titolare conferma di esserne soggetto (domanda sì/no nell'editor).
  const livro = country === 'PT' && v.complaints_book ? '\n<p><a href="https://www.livroreclamacoes.pt/">Livro de Reclamações eletrónico</a></p>' : ''
  return `<h1>${title}</h1>\n${rows}${livro}`
}

// draft: true solo in editor/anteprima; sul sito pubblicato l'avviso «modello» non compare.
export function privacyHtml(site, formMode = false, locale = site.locale, { draft = false } = {}) {
  const l = pick(locale), t = LEGAL[l], p = P[l], v = values(site), b = site.business, country = countryOf(site)
  const c = site.compliance?.controller || {}
  const channels = [b.whatsapp && t.channels.whatsapp, b.email && t.channels.email, b.phone && t.channels.phone].filter(Boolean).join(', ')
  const a = AUTHORITY[country]
  const auth = a ? `${a[0]} (<a href="${a[1]}">${a[1].replace(/^https:\/\/(www\.)?/, '').split('/')[0]}</a>)` : p.anyAuth
  const html = `<h1>${t.privacyTitle}</h1>
${draft ? `<p><strong>${t.template}</strong></p>\n` : ''}<h2>${t.hController}</h2>
<p>${esc(v.name)}${v.vat_id ? `, ${vatLabel(site, locale)} ` + esc(v.vat_id) : ''}${v.address ? ', ' + esc(v.address) : ''}. ${t.contact}: ${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : t.contactFallback}.</p>
<h2>${t.hData}</h2>
${formMode ? `<p>${t.form1}</p>
<p>${p.form2}</p>
<h2>${p.hRequired}</h2>
<p>${p.required}</p>
<h2>${t.hRetention}</h2>
<p>${p.retention(RETENTION_MONTHS)}</p>` : `<p>${t.noForm(channels, !!b.whatsapp)}</p>`}
<h2>${t.hRecipients}</h2>
<p>${formMode ? t.recForm : t.recNoForm}</p>
<h2>${t.hRights}</h2>
<p>${p.rights} ${p.complain(auth)}</p>
<h2>${p.hObject}</h2>
<p><strong>${p.object}</strong></p>
<h2>${t.hBrowsing}</h2>
<p>${t.browsing}</p>`
  return country === 'GB' && l === 'en' ? html.replace(/GDPR/g, 'UK GDPR') : html
}
