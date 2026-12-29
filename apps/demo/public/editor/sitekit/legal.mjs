// Informativa privacy e pagina cookie generate dai campi `compliance.controller`.
// Sono MODELLI: prima dell'apertura pubblica li fa validare un professionista (richiesta separata). Il testo lo dichiara.
// 6 lingue: it, en, es, pt (pt-PT), de, fr. L'italiano è il testo di riferimento; le altre sono traduzioni.
import { esc } from '/editor/sitekit/html.mjs'

export const CONSENT_VERSION = 'v1-2026-10'
export const RETENTION_MONTHS = 24 // richieste di contatto: cancellate dopo 24 mesi dall'ultimo scambio

export const LEGAL = {
  it: {
    consent: 'Acconsento a essere ricontattato da {name} per rispondere a questa richiesta. Ho letto l\u2019informativa privacy.',
    marketing: 'Voglio ricevere anche novità e offerte da {name} (facoltativo).',
    privacyTitle: 'Informativa privacy',
    template: 'Modello generato automaticamente. Il titolare deve verificarlo prima di considerarlo definitivo.',
    hController: 'Titolare del trattamento', vat: 'P. IVA', contact: 'Contatto privacy', contactFallback: 'indicato nei contatti del sito',
    hData: 'Quali dati trattiamo e perché', channels: { whatsapp: 'WhatsApp', email: 'email', phone: 'telefono' },
    noForm: (ch, wa) => `Questo sito <strong>non raccoglie dati</strong> con moduli. Se ci scrivi o ci chiami (${ch}) usiamo i recapiti che ci dai solo per risponderti (art. 6.1 b/f GDPR); ${wa ? 'WhatsApp e ' : ''}i fornitori di posta e telefonia trattano i dati secondo le proprie condizioni. Conserviamo la conversazione il tempo necessario a gestirla.`,
    form1: 'Se compili il modulo di contatto trattiamo nome, telefono e/o email e il messaggio, <strong>solo per risponderti</strong> (misure precontrattuali e legittimo interesse a rispondere alle richieste, art. 6.1 b/f GDPR). Se scegli la casella facoltativa per le novità, usiamo i tuoi recapiti anche per comunicazioni promozionali (consenso, art. 6.1 a), revocabile in ogni momento.',
    form2: 'Registriamo il testo e la versione del consenso che hai accettato, la data e un indirizzo IP <strong>troncato</strong> (ultimi bit azzerati) come prova del consenso.',
    hRetention: 'Per quanto tempo',
    retention: (m) => `Le richieste sono conservate per ${m} mesi dall\u2019ultimo scambio, poi cancellate. Le prove di consenso per lo stesso periodo.`,
    hRecipients: 'Chi li riceve',
    recForm: 'Il titolare. I dati del modulo sono gestiti per suo conto da S.C.A.L.A. (responsabile del trattamento, art. 28 GDPR) con server nell\u2019Unione Europea. Nessuna vendita dei dati, nessuna profilazione, nessun trasferimento extra-UE di questi dati.',
    recNoForm: 'Solo il titolare. Nessuna vendita dei dati, nessuna profilazione.',
    hRights: 'I tuoi diritti',
    rights: 'Accesso, rettifica, cancellazione, limitazione, opposizione, portabilità, revoca del consenso: scrivi al contatto privacy qui sopra. Puoi proporre reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).',
    hBrowsing: 'Navigazione',
    browsing: 'Questo sito non usa cookie, non usa strumenti di analisi di terzi, non carica font o script da altri siti.',
    cookieTitle: 'Cookie',
    cookie: 'Questo sito <strong>non installa cookie</strong> e non usa tracciamenti. Non c\u2019è nulla da accettare o rifiutare. Se in futuro il titolare attivasse strumenti che li richiedono, comparirà un avviso con il rifiuto come scelta predefinita.',
  },
  en: {
    consent: 'I agree to be contacted by {name} to answer this request. I have read the privacy notice.',
    marketing: 'I also want news and offers from {name} (optional).',
    privacyTitle: 'Privacy notice',
    template: 'Automatically generated template. The data controller must check it before treating it as final.',
    hController: 'Data controller', vat: 'VAT no.', contact: 'Privacy contact', contactFallback: 'shown in the contact details on this site',
    hData: 'What data we process and why', channels: { whatsapp: 'WhatsApp', email: 'email', phone: 'phone' },
    noForm: (ch, wa) => `This site <strong>does not collect data</strong> through forms. If you write to or call us (${ch}), we use the contact details you give us only to reply to you (Art. 6(1)(b) and (f) GDPR); ${wa ? 'WhatsApp, ' : ''}email and telephone providers process data under their own terms. We keep the conversation for as long as needed to handle it.`,
    form1: 'If you fill in the contact form, we process your name, phone number and/or email and your message, <strong>only to reply to you</strong> (pre-contractual steps and legitimate interest in answering enquiries, Art. 6(1)(b) and (f) GDPR). If you tick the optional box for news, we also use your contact details for promotional messages (consent, Art. 6(1)(a)), which you can withdraw at any time.',
    form2: 'We record the text and version of the consent you accepted, the date and a <strong>truncated</strong> IP address (last bits set to zero) as proof of consent.',
    hRetention: 'How long we keep it',
    retention: (m) => `Enquiries are kept for ${m} months from the last exchange, then deleted. Proof of consent is kept for the same period.`,
    hRecipients: 'Who receives it',
    recForm: 'The data controller. Form data is handled on the controller\u2019s behalf by S.C.A.L.A. (data processor, Art. 28 GDPR) on servers in the European Union. No sale of data, no profiling, no transfer of this data outside the EU.',
    recNoForm: 'Only the data controller. No sale of data, no profiling.',
    hRights: 'Your rights',
    rights: 'Access, rectification, erasure, restriction, objection, portability, withdrawal of consent: write to the privacy contact above. You can lodge a complaint with the Italian data protection authority, the Garante per la protezione dei dati personali (garanteprivacy.it).',
    hBrowsing: 'Browsing',
    browsing: 'This site uses no cookies, uses no third-party analytics tools and loads no fonts or scripts from other sites.',
    cookieTitle: 'Cookies',
    cookie: 'This site <strong>sets no cookies</strong> and uses no tracking. There is nothing to accept or reject. If in future the data controller enables tools that require them, a notice will appear with rejection as the default choice.',
  },
  es: {
    consent: 'Consiento que {name} se ponga en contacto conmigo para responder a esta solicitud. He leído la política de privacidad.',
    marketing: 'Quiero recibir también novedades y ofertas de {name} (opcional).',
    privacyTitle: 'Política de privacidad',
    template: 'Modelo generado automáticamente. El responsable del tratamiento debe revisarlo antes de considerarlo definitivo.',
    hController: 'Responsable del tratamiento', vat: 'NIF-IVA', contact: 'Contacto de privacidad', contactFallback: 'indicado en los datos de contacto del sitio',
    hData: 'Qué datos tratamos y por qué', channels: { whatsapp: 'WhatsApp', email: 'correo electrónico', phone: 'teléfono' },
    noForm: (ch, wa) => `Este sitio <strong>no recoge datos</strong> mediante formularios. Si nos escribes o nos llamas (${ch}), usamos los datos de contacto que nos facilitas solo para responderte (art. 6.1 b/f RGPD); ${wa ? 'WhatsApp y ' : ''}los proveedores de correo y telefonía tratan los datos según sus propias condiciones. Conservamos la conversación el tiempo necesario para gestionarla.`,
    form1: 'Si rellenas el formulario de contacto, tratamos tu nombre, teléfono y/o correo electrónico y el mensaje, <strong>solo para responderte</strong> (medidas precontractuales e interés legítimo en responder a las solicitudes, art. 6.1 b/f RGPD). Si marcas la casilla opcional de novedades, usamos tus datos de contacto también para comunicaciones promocionales (consentimiento, art. 6.1 a), revocable en cualquier momento.',
    form2: 'Registramos el texto y la versión del consentimiento que has aceptado, la fecha y una dirección IP <strong>truncada</strong> (últimos bits puestos a cero) como prueba del consentimiento.',
    hRetention: 'Durante cuánto tiempo',
    retention: (m) => `Las solicitudes se conservan durante ${m} meses desde el último intercambio y después se eliminan. Las pruebas de consentimiento, durante el mismo periodo.`,
    hRecipients: 'Quién los recibe',
    recForm: 'El responsable del tratamiento. Los datos del formulario los gestiona en su nombre S.C.A.L.A. (encargado del tratamiento, art. 28 RGPD) con servidores en la Unión Europea. No se venden los datos, no se elaboran perfiles y estos datos no se transfieren fuera de la UE.',
    recNoForm: 'Solo el responsable del tratamiento. No se venden los datos ni se elaboran perfiles.',
    hRights: 'Tus derechos',
    rights: 'Acceso, rectificación, supresión, limitación, oposición, portabilidad y retirada del consentimiento: escribe al contacto de privacidad indicado arriba. Puedes presentar una reclamación ante la autoridad italiana de protección de datos, el Garante per la protezione dei dati personali (garanteprivacy.it).',
    hBrowsing: 'Navegación',
    browsing: 'Este sitio no usa cookies, no usa herramientas de análisis de terceros y no carga fuentes ni scripts de otros sitios.',
    cookieTitle: 'Cookies',
    cookie: 'Este sitio <strong>no instala cookies</strong> ni utiliza rastreo. No hay nada que aceptar ni rechazar. Si en el futuro el responsable activa herramientas que las requieran, aparecerá un aviso con el rechazo como opción predeterminada.',
  },
  pt: {
    consent: 'Consinto ser contactado por {name} para responder a este pedido. Li a política de privacidade.',
    marketing: 'Quero receber também novidades e ofertas de {name} (opcional).',
    privacyTitle: 'Política de privacidade',
    template: 'Modelo gerado automaticamente. O responsável pelo tratamento deve verificá-lo antes de o considerar definitivo.',
    hController: 'Responsável pelo tratamento', vat: 'N.º de IVA', contact: 'Contacto de privacidade', contactFallback: 'indicado nos contactos do site',
    hData: 'Que dados tratamos e porquê', channels: { whatsapp: 'WhatsApp', email: 'e-mail', phone: 'telefone' },
    noForm: (ch, wa) => `Este site <strong>não recolhe dados</strong> através de formulários. Se nos escrever ou telefonar (${ch}), usamos os contactos que nos der apenas para lhe responder (art. 6.º, n.º 1, alíneas b) e f) do RGPD); ${wa ? 'o WhatsApp e ' : ''}os fornecedores de correio eletrónico e de telefone tratam os dados segundo as suas próprias condições. Conservamos a conversa durante o tempo necessário para a tratar.`,
    form1: 'Se preencher o formulário de contacto, tratamos o nome, o telefone e/ou o e-mail e a mensagem, <strong>apenas para lhe responder</strong> (diligências pré-contratuais e interesse legítimo em responder aos pedidos, art. 6.º, n.º 1, alíneas b) e f) do RGPD). Se assinalar a caixa opcional das novidades, usamos os seus contactos também para comunicações promocionais (consentimento, art. 6.º, n.º 1, alínea a)), que pode retirar a qualquer momento.',
    form2: 'Registamos o texto e a versão do consentimento que aceitou, a data e um endereço IP <strong>truncado</strong> (últimos bits a zero) como prova do consentimento.',
    hRetention: 'Durante quanto tempo',
    retention: (m) => `Os pedidos são conservados durante ${m} meses a contar do último contacto e depois eliminados. As provas de consentimento, pelo mesmo período.`,
    hRecipients: 'Quem os recebe',
    recForm: 'O responsável pelo tratamento. Os dados do formulário são geridos por conta deste pela S.C.A.L.A. (subcontratante, art. 28.º do RGPD) em servidores na União Europeia. Sem venda de dados, sem definição de perfis e sem transferência destes dados para fora da UE.',
    recNoForm: 'Apenas o responsável pelo tratamento. Sem venda de dados nem definição de perfis.',
    hRights: 'Os seus direitos',
    rights: 'Acesso, retificação, apagamento, limitação, oposição, portabilidade e retirada do consentimento: escreva para o contacto de privacidade acima. Pode apresentar reclamação à autoridade italiana de proteção de dados, o Garante per la protezione dei dati personali (garanteprivacy.it).',
    hBrowsing: 'Navegação',
    browsing: 'Este site não usa cookies, não usa ferramentas de análise de terceiros e não carrega tipos de letra nem scripts de outros sites.',
    cookieTitle: 'Cookies',
    cookie: 'Este site <strong>não instala cookies</strong> nem usa rastreio. Não há nada para aceitar ou recusar. Se no futuro o responsável ativar ferramentas que os exijam, surgirá um aviso com a recusa como opção predefinida.',
  },
  de: {
    consent: 'Ich willige ein, dass {name} mich kontaktiert, um diese Anfrage zu beantworten. Ich habe die Datenschutzerklärung gelesen.',
    marketing: 'Ich möchte außerdem Neuigkeiten und Angebote von {name} erhalten (freiwillig).',
    privacyTitle: 'Datenschutzerklärung',
    template: 'Automatisch erstellte Vorlage. Der Verantwortliche muss sie prüfen, bevor sie als endgültig gilt.',
    hController: 'Verantwortlicher', vat: 'USt-IdNr.', contact: 'Kontakt für Datenschutz', contactFallback: 'in den Kontaktangaben der Website genannt',
    hData: 'Welche Daten wir verarbeiten und warum', channels: { whatsapp: 'WhatsApp', email: 'E-Mail', phone: 'Telefon' },
    noForm: (ch, wa) => `Diese Website <strong>erhebt keine Daten</strong> über Formulare. Wenn Sie uns schreiben oder anrufen (${ch}), verwenden wir die von Ihnen angegebenen Kontaktdaten nur, um Ihnen zu antworten (Art. 6 Abs. 1 lit. b und f DSGVO); ${wa ? 'WhatsApp sowie ' : ''}E-Mail- und Telefonanbieter verarbeiten die Daten nach ihren eigenen Bedingungen. Wir bewahren die Kommunikation so lange auf, wie es für ihre Bearbeitung nötig ist.`,
    form1: 'Wenn Sie das Kontaktformular ausfüllen, verarbeiten wir Name, Telefonnummer und/oder E-Mail-Adresse und die Nachricht, <strong>nur um Ihnen zu antworten</strong> (vorvertragliche Maßnahmen und berechtigtes Interesse an der Beantwortung von Anfragen, Art. 6 Abs. 1 lit. b und f DSGVO). Wenn Sie das freiwillige Kästchen für Neuigkeiten ankreuzen, verwenden wir Ihre Kontaktdaten auch für Werbemitteilungen (Einwilligung, Art. 6 Abs. 1 lit. a), jederzeit widerrufbar.',
    form2: 'Als Nachweis der Einwilligung speichern wir den Wortlaut und die Version der von Ihnen akzeptierten Einwilligung, das Datum und eine <strong>gekürzte</strong> IP-Adresse (letzte Bits auf null gesetzt).',
    hRetention: 'Wie lange',
    retention: (m) => `Anfragen werden ${m} Monate ab dem letzten Kontakt gespeichert und danach gelöscht. Einwilligungsnachweise für denselben Zeitraum.`,
    hRecipients: 'Wer die Daten erhält',
    recForm: 'Der Verantwortliche. Die Formulardaten werden in seinem Auftrag von S.C.A.L.A. (Auftragsverarbeiter, Art. 28 DSGVO) auf Servern in der Europäischen Union verarbeitet. Kein Verkauf der Daten, kein Profiling, keine Übermittlung dieser Daten in Länder außerhalb der EU.',
    recNoForm: 'Nur der Verantwortliche. Kein Verkauf der Daten, kein Profiling.',
    hRights: 'Ihre Rechte',
    rights: 'Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit, Widerruf der Einwilligung: Schreiben Sie an den oben genannten Datenschutzkontakt. Sie können Beschwerde bei der italienischen Datenschutzbehörde, dem Garante per la protezione dei dati personali (garanteprivacy.it), einlegen.',
    hBrowsing: 'Nutzung der Website',
    browsing: 'Diese Website verwendet keine Cookies, keine Analysewerkzeuge von Dritten und lädt keine Schriftarten oder Skripte von anderen Websites.',
    cookieTitle: 'Cookies',
    cookie: 'Diese Website <strong>setzt keine Cookies</strong> und verwendet kein Tracking. Es gibt nichts anzunehmen oder abzulehnen. Sollte der Verantwortliche künftig Werkzeuge aktivieren, die solche erfordern, erscheint ein Hinweis, bei dem die Ablehnung voreingestellt ist.',
  },
  fr: {
    consent: 'J\u2019accepte d\u2019être recontacté(e) par {name} pour répondre à cette demande. J\u2019ai lu la politique de confidentialité.',
    marketing: 'Je souhaite aussi recevoir les actualités et les offres de {name} (facultatif).',
    privacyTitle: 'Politique de confidentialité',
    template: 'Modèle généré automatiquement. Le responsable du traitement doit le vérifier avant de le considérer comme définitif.',
    hController: 'Responsable du traitement', vat: 'N° TVA', contact: 'Contact pour la confidentialité', contactFallback: 'indiqué dans les coordonnées du site',
    hData: 'Quelles données nous traitons et pourquoi', channels: { whatsapp: 'WhatsApp', email: 'e-mail', phone: 'téléphone' },
    noForm: (ch, wa) => `Ce site <strong>ne collecte pas de données</strong> au moyen de formulaires. Si vous nous écrivez ou nous appelez (${ch}), nous utilisons les coordonnées que vous nous donnez uniquement pour vous répondre (art. 6, par. 1, points b) et f) du RGPD) ; ${wa ? 'WhatsApp et ' : ''}les fournisseurs de messagerie et de téléphonie traitent les données selon leurs propres conditions. Nous conservons l\u2019échange le temps nécessaire à son traitement.`,
    form1: 'Si vous remplissez le formulaire de contact, nous traitons le nom, le téléphone et/ou l\u2019e-mail et le message, <strong>uniquement pour vous répondre</strong> (mesures précontractuelles et intérêt légitime à répondre aux demandes, art. 6, par. 1, points b) et f) du RGPD). Si vous cochez la case facultative pour les actualités, nous utilisons aussi vos coordonnées pour des communications promotionnelles (consentement, art. 6, par. 1, point a)), que vous pouvez retirer à tout moment.',
    form2: 'Comme preuve du consentement, nous enregistrons le texte et la version du consentement que vous avez accepté, la date et une adresse IP <strong>tronquée</strong> (derniers bits mis à zéro).',
    hRetention: 'Pendant combien de temps',
    retention: (m) => `Les demandes sont conservées pendant ${m} mois à compter du dernier échange, puis supprimées. Les preuves de consentement pendant la même durée.`,
    hRecipients: 'Qui les reçoit',
    recForm: 'Le responsable du traitement. Les données du formulaire sont gérées pour son compte par S.C.A.L.A. (sous-traitant, art. 28 du RGPD) sur des serveurs situés dans l\u2019Union européenne. Aucune vente des données, aucun profilage, aucun transfert de ces données hors de l\u2019UE.',
    recNoForm: 'Uniquement le responsable du traitement. Aucune vente des données, aucun profilage.',
    hRights: 'Vos droits',
    rights: 'Accès, rectification, effacement, limitation, opposition, portabilité, retrait du consentement : écrivez au contact pour la confidentialité indiqué ci-dessus. Vous pouvez introduire une réclamation auprès de l\u2019autorité italienne de protection des données, le Garante per la protezione dei dati personali (garanteprivacy.it).',
    hBrowsing: 'Navigation',
    browsing: 'Ce site n\u2019utilise pas de cookies, n\u2019utilise pas d\u2019outils d\u2019analyse de tiers et ne charge ni polices ni scripts depuis d\u2019autres sites.',
    cookieTitle: 'Cookies',
    cookie: 'Ce site <strong>n\u2019installe aucun cookie</strong> et n\u2019utilise aucun traçage. Il n\u2019y a rien à accepter ni à refuser. Si à l\u2019avenir le responsable active des outils qui en nécessitent, un avis apparaîtra avec le refus comme choix par défaut.',
  },
}

const pick = (locale) => LEGAL[locale] || LEGAL.it

export function consentText(name, locale = 'it') {
  return pick(locale).consent.replace('{name}', () => name)
}

export function marketingText(name, locale = 'it') {
  return pick(locale).marketing.replace('{name}', () => name)
}

export function privacyHtml(site, formMode = false, locale = site.locale) {
  const t = pick(locale), c = site.compliance?.controller || {}, b = site.business
  const name = c.name || b.legal_name || b.name
  const addr = c.address || (b.address ? `${b.address.street}, ${b.address.postal_code} ${b.address.city} (${(b.address.province || '').toUpperCase()})` : '')
  const channels = [b.whatsapp && t.channels.whatsapp, b.email && t.channels.email, b.phone && t.channels.phone].filter(Boolean).join(', ')
  return `<h1>${t.privacyTitle}</h1>
<p><strong>${t.template}</strong></p>
<h2>${t.hController}</h2>
<p>${esc(name)}${c.vat_id || b.vat_id ? `, ${t.vat} ` + esc(c.vat_id || b.vat_id) : ''}${addr ? ', ' + esc(addr) : ''}. ${t.contact}: ${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : t.contactFallback}.</p>
<h2>${t.hData}</h2>
${formMode ? '' : `<p>${t.noForm(channels, !!b.whatsapp)}</p>`}
${formMode ? `<p>${t.form1}</p>
<p>${t.form2}</p>
<h2>${t.hRetention}</h2>
<p>${t.retention(RETENTION_MONTHS)}</p>` : ''}
<h2>${t.hRecipients}</h2>
${formMode ? `<p>${t.recForm}</p>` : `<p>${t.recNoForm}</p>`}
<h2>${t.hRights}</h2>
<p>${t.rights}</p>
<h2>${t.hBrowsing}</h2>
<p>${t.browsing}</p>`
}

export function cookieHtml(locale = 'it') {
  const t = pick(locale)
  return `<h1>${t.cookieTitle}</h1><p>${t.cookie}</p>`
}
