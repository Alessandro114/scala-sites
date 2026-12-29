// Messaggi rivolti al titolare (validazione, export, bozza) e frasi che la bozza mette nel sito. Ordine delle righe: [it, en, es, pt, de, fr].
// L'italiano e' il testo storico. La guida LEGGIMI-PUBBLICA e' in fondo.
const ORDER = ['it', 'en', 'es', 'pt', 'de', 'fr']
export const MESSAGES = {
  "required": ["obbligatorio", "required", "obligatorio", "obrigatório", "Pflichtfeld", "obligatoire"],
  "mustBeText": ["deve essere testo", "must be text", "debe ser texto", "tem de ser texto", "muss Text sein", "doit être du texte"],
  "maxChars": ["massimo {0} caratteri", "maximum {0} characters", "máximo {0} caracteres", "máximo {0} caracteres", "höchstens {0} Zeichen", "{0} caractères au maximum"],
  "noTags": ["non usare < >", "do not use < >", "no uses < >", "não use < >", "bitte keine < > verwenden", "n’utilisez pas < >"],
  "siteMissing": ["sito mancante", "website missing", "falta la web", "site em falta", "Website fehlt", "site manquant"],
  "expected": ["atteso {0}", "expected {0}", "se esperaba {0}", "esperado {0}", "erwartet: {0}", "valeur attendue : {0}"],
  "slug": ["minuscolo, cifre e trattini, 3-41 caratteri", "lowercase, digits and hyphens, 3-41 characters", "minúsculas, cifras y guiones, 3-41 caracteres", "minúsculas, algarismos e hífenes, 3-41 caracteres", "Kleinbuchstaben, Ziffern und Bindestriche, 3-41 Zeichen", "minuscules, chiffres et traits d’union, 3 à 41 caractères"],
  "badFormat": ["formato non valido", "invalid format", "formato no válido", "formato inválido", "ungültiges Format", "format non valide"],
  "needContact": ["serve almeno un telefono, un WhatsApp o un’email", "at least a phone, a WhatsApp or an email is needed", "hace falta al menos un teléfono, un WhatsApp o un email", "é necessário pelo menos um telefone, um WhatsApp ou um email", "mindestens Telefon, WhatsApp oder E-Mail ist nötig", "il faut au moins un téléphone, un WhatsApp ou un e-mail"],
  "cap5": ["CAP di 5 cifre", "5-digit postcode", "código postal de 5 cifras", "código postal de 5 algarismos", "PLZ mit 5 Ziffern", "code postal à 5 chiffres"],
  "cap4": ["CAP di 4 cifre", "4-digit postcode", "código postal de 4 cifras", "código postal de 4 algarismos", "PLZ mit 4 Ziffern", "code postal à 4 chiffres"],
  "capPT": ["CAP nel formato 0000-000", "postcode in the format 0000-000", "código postal con el formato 0000-000", "código postal no formato 0000-000", "PLZ im Format 0000-000", "code postal au format 0000-000"],
  "capGB": ["CAP britannico, es. SW1A 1AA", "UK postcode, e.g. SW1A 1AA", "código postal británico, p. ej. SW1A 1AA", "código postal britânico, ex. SW1A 1AA", "britische PLZ, z. B. SW1A 1AA", "code postal britannique, p. ex. SW1A 1AA"],
  "needPrefix": ["scrivi il numero con il prefisso internazionale (+…)", "write the number with the international prefix (+…)", "escribe el número con el prefijo internacional (+…)", "escreva o número com o indicativo internacional (+…)", "Nummer mit internationaler Vorwahl (+…) eingeben", "saisissez le numéro avec l’indicatif international (+…)"],
  "prov2": ["sigla di 2 lettere", "2-letter code", "código de 2 letras", "sigla de 2 letras", "Kürzel mit 2 Buchstaben", "code de 2 lettres"],
  "badGeo": ["coordinate non valide", "invalid coordinates", "coordenadas no válidas", "coordenadas inválidas", "ungültige Koordinaten", "coordonnées non valides"],
  "days": ["giorni: {0}", "days: {0}", "días: {0}", "dias: {0}", "Tage: {0}", "jours : {0}"],
  "timeFmt": ["orari HH:MM", "times as HH:MM", "horas en formato HH:MM", "horas no formato HH:MM", "Uhrzeiten im Format HH:MM", "heures au format HH:MM"],
  "sameTime": ["apertura e chiusura non possono essere uguali", "opening and closing cannot be the same", "la apertura y el cierre no pueden ser iguales", "a abertura e o fecho não podem ser iguais", "Öffnungs- und Schließzeit dürfen nicht gleich sein", "l’ouverture et la fermeture ne peuvent pas être identiques"],
  "badTheme": ["tema sconosciuto", "unknown theme", "tema desconocido", "tema desconhecido", "unbekanntes Farbschema", "thème inconnu"],
  "badColor": ["colore #rrggbb", "colour as #rrggbb", "color en formato #rrggbb", "cor no formato #rrggbb", "Farbe im Format #rrggbb", "couleur au format #rrggbb"],
  "badType": ["tipo non ammesso", "type not allowed", "tipo no admitido", "tipo não permitido", "Typ nicht zulässig", "type non autorisé"],
  "oneSection": ["almeno una sezione", "at least one section", "al menos una sección", "pelo menos uma secção", "mindestens ein Abschnitt", "au moins une section"],
  "max": ["massimo {0}", "maximum {0}", "máximo {0}", "máximo {0}", "höchstens {0}", "{0} au maximum"],
  "badSection": ["sezione sconosciuta", "unknown section", "sección desconocida", "secção desconhecida", "unbekannter Abschnitt", "section inconnue"],
  "badId": ["id: minuscole, cifre e trattini (max 31)", "id: lowercase, digits and hyphens (max 31)", "id: minúsculas, cifras y guiones (máx. 31)", "id: minúsculas, algarismos e hífenes (máx. 31)", "ID: Kleinbuchstaben, Ziffern und Bindestriche (max. 31)", "id : minuscules, chiffres et traits d’union (31 max.)"],
  "dupId": ["id duplicato", "duplicate id", "id duplicado", "id duplicado", "doppelte ID", "id en double"],
  "badCta": ["cta sconosciuta", "unknown call to action", "acción desconocida", "ação desconhecida", "unbekannte Aktion", "action inconnue"],
  "itemsRange": ["1-{0} voci", "1-{0} items", "1-{0} elementos", "1-{0} itens", "1-{0} Einträge", "1 à {0} lignes"],
  "onlyUploaded": ["solo file caricati: assets/nome.webp|jpg|png|avif", "uploaded files only: assets/name.webp|jpg|png|avif", "solo archivos subidos: assets/nombre.webp|jpg|png|avif", "apenas ficheiros carregados: assets/nome.webp|jpg|png|avif", "nur hochgeladene Dateien: assets/name.webp|jpg|png|avif", "fichiers importés uniquement : assets/nom.webp|jpg|png|avif"],
  "altRequired": ["testo alternativo obbligatorio", "alternative text required", "el texto alternativo es obligatorio", "o texto alternativo é obrigatório", "Alternativtext ist erforderlich", "texte alternatif obligatoire"],
  "reviewSource": ["indica dove e’ stata scritta (es. Google, di persona)", "say where it was written (e.g. Google, in person)", "indica dónde se escribió (p. ej. Google, en persona)", "indique onde foi escrita (ex. Google, pessoalmente)", "geben Sie an, wo sie abgegeben wurde (z. B. Google, persönlich)", "indiquez où il a été écrit (p. ex. Google, en personne)"],
  "reviewConsent": ["serve il consenso dell’autore a pubblicarla", "the author’s consent to publish it is required", "hace falta el consentimiento del autor para publicarla", "é necessário o consentimento do autor para a publicar", "die Einwilligung des Verfassers zur Veröffentlichung ist nötig", "le consentement de l’auteur à sa publication est nécessaire"],
  "isoDate": ["data ISO 8601", "ISO 8601 date", "fecha ISO 8601", "data ISO 8601", "Datum nach ISO 8601", "date au format ISO 8601"],
  "indexable": ["indicizzabile solo con content_reviewed=true", "indexable only with content_reviewed=true", "indexable solo con content_reviewed=true", "indexável apenas com content_reviewed=true", "indexierbar nur mit content_reviewed=true", "indexable seulement avec content_reviewed=true"],
  "cookieNone": ["in MVP solo \"none\": nessun cookie, nessun tracciamento di terzi", "only \"none\" for now: no cookies, no third-party tracking", "por ahora solo \"none\": sin cookies ni rastreo de terceros", "por agora apenas \"none\": sem cookies nem rastreio de terceiros", "derzeit nur \"none\": keine Cookies, kein Tracking durch Dritte", "pour l’instant uniquement \"none\" : aucun cookie, aucun traçage tiers"],
  "liveReviewed": ["la pubblicazione richiede content_reviewed=true", "publishing requires content_reviewed=true", "la publicación requiere content_reviewed=true", "a publicação requer content_reviewed=true", "die Veröffentlichung erfordert content_reviewed=true", "la publication exige content_reviewed=true"],
  "liveFlags": ["{0} contenuti ancora \"da verificare\"", "{0} items still \"to verify\"", "{0} contenidos aún \"por verificar\"", "{0} conteúdos ainda \"a verificar\"", "{0} Inhalte noch \"zu prüfen\"", "{0} contenus encore « à vérifier »"],
  "controller": ["titolare del trattamento obbligatorio", "data controller required", "el responsable del tratamiento es obligatorio", "o responsável pelo tratamento é obrigatório", "Verantwortlicher ist erforderlich", "responsable du traitement obligatoire"],
  "privacyContact": ["contatto privacy obbligatorio", "privacy contact required", "el contacto de privacidad es obligatorio", "o contacto de privacidade é obrigatório", "Datenschutzkontakt ist erforderlich", "contact pour la confidentialité obligatoire"],
  "forbidden": ["contenuto non ammesso: {0}", "content not allowed: {0}", "contenido no admitido: {0}", "conteúdo não permitido: {0}", "unzulässiger Inhalt: {0}", "contenu non autorisé : {0}"],
  "rule:categoria vietata": ["categoria vietata", "prohibited category", "categoría prohibida", "categoria proibida", "verbotene Kategorie", "catégorie interdite"],
  "rule:possibile phishing": ["possibile phishing", "possible phishing", "posible phishing", "possível phishing", "mögliches Phishing", "hameçonnage possible"],
  "rule:URL non valido": ["URL non valido", "invalid URL", "URL no válida", "URL inválido", "ungültige URL", "URL non valide"],
  "rule:solo https": ["solo https", "https only", "solo https", "apenas https", "nur https", "https uniquement"],
  "rule:credenziali nell’URL": ["credenziali nell’URL", "credentials in the URL", "credenciales en la URL", "credenciais no URL", "Zugangsdaten in der URL", "identifiants dans l’URL"],
  "rule:link accorciato": ["link accorciato", "shortened link", "enlace acortado", "ligação encurtada", "gekürzter Link", "lien raccourci"],
  "rule:dominio punycode (omografi)": ["dominio punycode (omografi)", "punycode domain (look-alike characters)", "dominio punycode (caracteres similares)", "domínio punycode (caracteres semelhantes)", "Punycode-Domain (ähnlich aussehende Zeichen)", "domaine punycode (caractères ressemblants)"],
  "rule:indirizzo IP al posto del dominio": ["indirizzo IP al posto del dominio", "IP address instead of a domain", "dirección IP en lugar de un dominio", "endereço IP em vez de um domínio", "IP-Adresse statt Domain", "adresse IP à la place du domaine"],
  "photoMissing": ["foto mancante: {0}", "missing photo: {0}", "falta la foto: {0}", "fotografia em falta: {0}", "Foto fehlt: {0}", "photo manquante : {0}"],
  "badUrl": ["indirizzo del sito: serve https://dominio (senza spazi)", "website address: https://domain is required (no spaces)", "dirección de la web: debe ser https://dominio (sin espacios)", "endereço do site: tem de ser https://domínio (sem espaços)", "Website-Adresse: https://domain erforderlich (ohne Leerzeichen)", "adresse du site : https://domaine attendu (sans espaces)"],
  "wFlags": ["{0} contenuti ancora \"da verificare\": il sito resta non indicizzabile finché non li confermi", "{0} items still \"to verify\": the website stays non-indexable until you confirm them", "{0} contenidos aún \"por verificar\": la web no será indexable hasta que los confirmes", "{0} conteúdos ainda \"a verificar\": o site não é indexável enquanto não os confirmar", "{0} Inhalte noch \"zu prüfen\": Die Website bleibt nicht indexierbar, bis Sie sie bestätigen", "{0} contenus encore « à vérifier » : le site reste non indexable tant que vous ne les confirmez pas"],
  "wUnreviewed": ["contenuti non ancora confermati dal titolare: il sito resta non indicizzabile (noindex)", "content not yet confirmed by the owner: the website stays non-indexable (noindex)", "contenido aún no confirmado por el titular: la web no es indexable (noindex)", "conteúdos ainda não confirmados pelo titular: o site não é indexável (noindex)", "Inhalte noch nicht vom Inhaber bestätigt: Die Website bleibt nicht indexierbar (noindex)", "contenus pas encore confirmés par le propriétaire : le site reste non indexable (noindex)"],
  "wNoUrl": ["Non hai indicato l’indirizzo del sito: finché manca, il sito non compare su Google. Puoi aggiungerlo e scaricare di nuovo.", "You have not given the website address: until you do, the site will not appear on Google. You can add it and download again.", "No has indicado la dirección de la web: mientras falte, la web no aparecerá en Google. Puedes añadirla y volver a descargar.", "Não indicou o endereço do site: enquanto faltar, o site não aparece no Google. Pode acrescentá-lo e descarregar de novo.", "Sie haben keine Website-Adresse angegeben: Ohne sie erscheint die Website nicht bei Google. Sie können sie ergänzen und erneut herunterladen.", "Vous n’avez pas indiqué l’adresse du site : sans elle, le site n’apparaît pas sur Google. Vous pouvez l’ajouter et télécharger à nouveau."],
  "wRegulated": ["settore regolamentato o contenuti da rivedere: controlla i testi con attenzione prima di pubblicare", "regulated sector or content to review: check the texts carefully before publishing", "sector regulado o contenido por revisar: revisa bien los textos antes de publicar", "setor regulado ou conteúdos a rever: verifique os textos com atenção antes de publicar", "reglementierte Branche oder zu prüfende Inhalte: Kontrollieren Sie die Texte vor der Veröffentlichung sorgfältig", "secteur réglementé ou contenus à revoir : relisez attentivement les textes avant de publier"],
  "exportBlocked": ["esportazione bloccata: {0}", "export blocked: {0}", "exportación bloqueada: {0}", "exportação bloqueada: {0}", "Export blockiert: {0}", "export bloqué : {0}"],
  "noteAiDown": ["AI non disponibile o risposta non valida: bozza dai soli fatti", "AI unavailable or invalid answer: draft built from the facts only", "IA no disponible o respuesta no válida: borrador hecho solo con los datos", "IA indisponível ou resposta inválida: rascunho feito apenas com os dados", "KI nicht verfügbar oder Antwort ungültig: Entwurf nur aus den Angaben", "IA indisponible ou réponse non valide : brouillon à partir des seules informations"],
  "noteAiDropped": ["scartato \"{0}\" scritto dall’AI: contiene {1}", "\"{0}\" written by AI discarded: it contains {1}", "descartado \"{0}\" escrito por la IA: contiene {1}", "rejeitado \"{0}\" escrito pela IA: contém {1}", "von der KI geschriebenes \"{0}\" verworfen: enthält {1}", "« {0} » rédigé par l’IA écarté : il contient {1}"],
  "noteAbout": ["Manca la presentazione: scrivi 2-3 frasi su di voi (la sezione resta nascosta finché non c’è).", "The introduction is missing: write 2-3 sentences about yourselves (the section stays hidden until then).", "Falta la presentación: escribe 2-3 frases sobre vosotros (la sección queda oculta hasta entonces).", "Falta a apresentação: escreva 2-3 frases sobre o seu negócio (a secção fica oculta até lá).", "Die Vorstellung fehlt: Schreiben Sie 2-3 Sätze über sich (bis dahin bleibt der Abschnitt ausgeblendet).", "La présentation manque : écrivez 2 ou 3 phrases sur vous (la section reste masquée tant qu’elle est vide)."],
  "noteServices": ["Mancano {0}: elenca nome (e, se vuoi, prezzo) di ciascuno. Nessun prezzo viene inventato.", "Missing {0}: list the name (and, if you like, the price) of each. No price is made up.", "Falta completar «{0}»: indica el nombre (y, si quieres, el precio) de cada elemento. No se inventa ningún precio.", "Falta preencher «{0}»: indique o nome (e, se quiser, o preço) de cada item. Nenhum preço é inventado.", "„{0}“ fehlt: Nennen Sie jeweils den Namen (und, wenn Sie möchten, den Preis). Es wird kein Preis erfunden.", "Il manque « {0} » : indiquez le nom (et, si vous le souhaitez, le prix) de chaque élément. Aucun prix n’est inventé."],
  "noteHours": ["Mancano gli orari: senza non vengono mostrati né inseriti nei dati per Google.", "Opening hours are missing: without them they are neither shown nor added to the data for Google.", "Faltan los horarios: sin ellos no se muestran ni se incluyen en los datos para Google.", "Falta o horário: sem ele não é mostrado nem incluído nos dados para o Google.", "Die Öffnungszeiten fehlen: Ohne sie werden sie weder angezeigt noch in die Daten für Google aufgenommen.", "Les horaires manquent : sans eux, ils ne sont ni affichés ni ajoutés aux données pour Google."],
  "noteGallery": ["Nessuna foto caricata: la galleria resta nascosta. Carica foto TUE (nessuna immagine di repertorio viene inserita al posto delle tue).", "No photos uploaded: the gallery stays hidden. Upload YOUR OWN photos (no stock image is put in their place).", "No hay fotos: la galería queda oculta. Sube fotos TUYAS (no se ponen imágenes de archivo en su lugar).", "Nenhuma fotografia carregada: a galeria fica oculta. Carregue fotografias SUAS (não são usadas imagens de arquivo no seu lugar).", "Keine Fotos hochgeladen: Die Galerie bleibt ausgeblendet. Laden Sie EIGENE Fotos hoch (es werden keine Archivbilder eingesetzt).", "Aucune photo ajoutée : la galerie reste masquée. Ajoutez VOS photos (aucune image de banque n’est mise à leur place)."],
  "noteReviews": ["Recensioni: aggiungile solo se vere e con il consenso dell’autore. Non vengono mai generate.", "Reviews: add them only if real and with the author’s consent. They are never generated.", "Reseñas: añádelas solo si son reales y con el consentimiento del autor. Nunca se generan.", "Avaliações: adicione-as apenas se forem verdadeiras e com o consentimento do autor. Nunca são geradas.", "Bewertungen: nur echte und mit Einwilligung des Verfassers hinzufügen. Sie werden nie erzeugt.", "Avis : ajoutez-les seulement s’ils sont réels et avec le consentement de leur auteur. Ils ne sont jamais générés."],
}

export function tr(lang, key, ...args) {
  const row = MESSAGES[key]
  if (!row) return key
  const s = row[ORDER.indexOf(lang)] ?? row[1]
  return args.reduce((out, a, i) => out.split(`{${i}}`).join(a), s)
}

export const SITE_TEXT = {
  it: {"in": "a", "seo": "Contatti, orari e indicazioni.", "where": "Dove siete?", "how": "Come vi contatto?", "phone": "Telefono", "email": "email"},
  en: {"in": "in", "seo": "Contacts, opening hours and directions.", "where": "Where are you?", "how": "How can I contact you?", "phone": "Phone", "email": "email"},
  es: {"in": "en", "seo": "Contacto, horarios y cómo llegar.", "where": "¿Dónde estáis?", "how": "¿Cómo os contacto?", "phone": "Teléfono", "email": "email"},
  pt: {"in": "em", "seo": "Contactos, horários e como chegar.", "where": "Onde estão?", "how": "Como vos contacto?", "phone": "Telefone", "email": "email"},
  de: {"in": "in", "seo": "Kontakt, Öffnungszeiten und Anfahrt.", "where": "Wo finde ich Sie?", "how": "Wie kann ich Sie erreichen?", "phone": "Telefon", "email": "E-Mail"},
  fr: {"in": "à", "seo": "Contact, horaires et itinéraire.", "where": "Où êtes-vous ?", "how": "Comment vous contacter ?", "phone": "Téléphone", "email": "e-mail"},
}

const guideIt = (site, baseUrl, indexable) => `PUBBLICA IL TUO SITO — ${site.business.name}
=====================================================
Questa cartella contiene il tuo sito completo. È fatto di file semplici (HTML, nessun JavaScript, nessun cookie).
Il sito è tuo: lo pubblichi sul tuo dominio e sul tuo hosting. S.C.A.L.A. non ospita questo sito.

1) COSA CARICARE
   Carica TUTTO il contenuto di questa cartella nella cartella principale del tuo sito (di solito "public_html" o "www").
   Il file "index.html" deve stare nella cartella principale. Non caricare questo file di testo né site.json (puoi, non serve).
2) DOVE
   - Hosting con FTP/pannello (Aruba, Register, SiteGround...): carica con il file manager o con FileZilla.
   - Cloudflare Pages, Netlify, GitHub Pages: trascina la cartella nella schermata "carica sito".
   Il file "_headers" è usato da Cloudflare Pages e Netlify per la sicurezza; sugli altri hosting si ignora senza danni.
3) INDICIZZAZIONE
   ${indexable ? 'Il sito è pronto per Google (indicizzabile).' : 'Il sito è stato esportato in modalità NON INDICIZZABILE (noindex): è la scelta sicura finché non hai controllato i testi. Torna nell’editor, conferma i contenuti da verificare, indica l’indirizzo del sito ed esporta di nuovo.'}
4) PRIMA DI PUBBLICARE, CONTROLLA
   [ ] orari, prezzi, indirizzo e telefono sono giusti
   [ ] la pagina "Informativa privacy" è corretta (è un modello: fai verificare da chi segue la tua privacy)
   [ ] le foto sono tue o hai il diritto di usarle
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] i testi rispettano le regole di comunicazione del tuo settore (professioni sanitarie/legali/finanziarie)\n' : ''}5) CONTATTI
   ${site.lead?.mode === 'form' ? 'Il modulo invia le richieste a S.C.A.L.A./CRM, che le gira a te: serve l’account collegato.' : `Il sito usa ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'email', site.business.phone && 'telefono'].filter(Boolean).join(', ')}: nessuna configurazione, nessun dato passa da noi.`}
6) AGGIORNARE IL SITO
   Apri di nuovo l'editor, estrai lo ZIP, scegli "Riapri un sito già scaricato", carica "site.json", modifica, esporta e ricarica i file.
${baseUrl ? `\nIndirizzo indicato: ${baseUrl}\n` : ''}`

const guideEn = (site, baseUrl, indexable) => `PUBLISH YOUR WEBSITE — ${site.business.name}
=====================================================
This folder contains your complete website. It is made of simple files (HTML, no JavaScript, no cookies).
The website is yours: you publish it on your own domain and hosting. S.C.A.L.A. does not host this website.

1) WHAT TO UPLOAD
   Upload EVERYTHING in this folder to the main folder of your website (usually "public_html" or "www").
   The file "index.html" must be in the main folder. There is no need to upload this text file or site.json.
2) WHERE
   - Hosting with FTP/control panel: upload with the file manager or FileZilla.
   - Cloudflare Pages, Netlify, GitHub Pages: drag the folder onto the "upload site" screen.
   The "_headers" file is used by Cloudflare Pages and Netlify for security; other hosts ignore it safely.
3) SEARCH ENGINES
   ${indexable ? 'The website is ready for Google (indexable).' : 'The website was exported as NOT INDEXABLE (noindex): the safe choice until you have checked the texts. Go back to the editor, confirm the content to verify, enter the website address and export again.'}
4) BEFORE PUBLISHING, CHECK
   [ ] hours, prices, address and phone are correct
   [ ] the "Privacy notice" page is correct (it is a template: have it checked by whoever handles your privacy)
   [ ] the photos are yours or you have the right to use them
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] the texts follow the advertising rules of your sector (health/legal/financial professions)\n' : ''}5) CONTACTS
   ${site.lead?.mode === 'form' ? 'The form sends requests to S.C.A.L.A./CRM, which forwards them to you: a connected account is required.' : `The website uses ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'email', site.business.phone && 'phone'].filter(Boolean).join(', ')}: no setup needed, no data goes through us.`}
6) UPDATING THE WEBSITE
   Open the editor again, unzip the file, choose "Reopen a downloaded website", load "site.json", edit, export and upload the files again.
${baseUrl ? `\nAddress entered: ${baseUrl}\n` : ''}`

const guideEs = (site, baseUrl, indexable) => `PUBLICA TU WEB — ${site.business.name}
=====================================================
Esta carpeta contiene tu web completa. Está formada por archivos sencillos (HTML, sin JavaScript, sin cookies).
La web es tuya: la publicas en tu dominio y en tu hosting. S.C.A.L.A. no aloja esta web.

1) QUÉ SUBIR
   Sube TODO el contenido de esta carpeta a la carpeta principal de tu web (normalmente "public_html" o "www").
   El archivo "index.html" debe estar en la carpeta principal. No hace falta subir este archivo de texto ni site.json.
2) DÓNDE
   - Hosting con FTP/panel: sube con el gestor de archivos o con FileZilla.
   - Cloudflare Pages, Netlify, GitHub Pages: arrastra la carpeta a la pantalla de subida.
   Cloudflare Pages y Netlify usan el archivo "_headers" para la seguridad; en otros hostings se ignora sin problemas.
3) BUSCADORES
   ${indexable ? 'La web está lista para Google (indexable).' : 'La web se ha exportado como NO INDEXABLE (noindex): es la opción segura hasta que hayas revisado los textos. Vuelve al editor, confirma el contenido por verificar, indica la dirección de la web y exporta de nuevo.'}
4) ANTES DE PUBLICAR, COMPRUEBA
   [ ] horarios, precios, dirección y teléfono son correctos
   [ ] la página "Política de privacidad" es correcta (es un modelo: que la revise quien lleve tu privacidad)
   [ ] las fotos son tuyas o tienes derecho a usarlas
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] los textos cumplen las normas de publicidad de tu sector (profesiones sanitarias/jurídicas/financieras)\n' : ''}5) CONTACTOS
   ${site.lead?.mode === 'form' ? 'El formulario envía las solicitudes a S.C.A.L.A./CRM, que te las reenvía: hace falta una cuenta conectada.' : `La web usa ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'email', site.business.phone && 'teléfono'].filter(Boolean).join(', ')}: sin configuración, ningún dato pasa por nosotros.`}
6) ACTUALIZAR LA WEB
   Abre de nuevo el editor, descomprime el ZIP, elige "Reabrir una web ya descargada", carga "site.json", modifica, exporta y vuelve a subir los archivos.
${baseUrl ? `\nDirección indicada: ${baseUrl}\n` : ''}`

const guidePt = (site, baseUrl, indexable) => `PUBLIQUE O SEU SITE — ${site.business.name}
=====================================================
Esta pasta contém o seu site completo. É feito de ficheiros simples (HTML, sem JavaScript, sem cookies).
O site é seu: publica-o no seu domínio e no seu alojamento. A S.C.A.L.A. não aloja este site.

1) O QUE CARREGAR
   Carregue TODO o conteúdo desta pasta para a pasta principal do seu site (normalmente "public_html" ou "www").
   O ficheiro "index.html" tem de estar na pasta principal. Não é preciso carregar este ficheiro de texto nem o site.json.
2) ONDE
   - Alojamento com FTP/painel: carregue com o gestor de ficheiros ou com o FileZilla.
   - Cloudflare Pages, Netlify, GitHub Pages: arraste a pasta para o ecrã de carregamento.
   O ficheiro "_headers" é usado pelo Cloudflare Pages e pela Netlify para a segurança; noutros alojamentos é ignorado sem problemas.
3) MOTORES DE PESQUISA
   ${indexable ? 'O site está pronto para o Google (indexável).' : 'O site foi exportado como NÃO INDEXÁVEL (noindex): é a opção segura enquanto não verificar os textos. Volte ao editor, confirme os conteúdos a verificar, indique o endereço do site e exporte novamente.'}
4) ANTES DE PUBLICAR, VERIFIQUE
   [ ] horários, preços, morada e telefone estão corretos
   [ ] a página "Política de privacidade" está correta (é um modelo: peça a quem trata da sua privacidade que a verifique)
   [ ] as fotografias são suas ou tem o direito de as usar
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] os textos respeitam as regras de publicidade do seu setor (profissões de saúde/jurídicas/financeiras)\n' : ''}5) CONTACTOS
   ${site.lead?.mode === 'form' ? 'O formulário envia os pedidos para a S.C.A.L.A./CRM, que os reencaminha para si: é necessária uma conta ligada.' : `O site usa ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'email', site.business.phone && 'telefone'].filter(Boolean).join(', ')}: sem configuração, nenhum dado passa por nós.`}
6) ATUALIZAR O SITE
   Abra novamente o editor, extraia o ZIP, escolha "Reabrir um site já descarregado", carregue "site.json", altere, exporte e volte a carregar os ficheiros.
${baseUrl ? `\nEndereço indicado: ${baseUrl}\n` : ''}`

const guideDe = (site, baseUrl, indexable) => `VERÖFFENTLICHEN SIE IHRE WEBSITE — ${site.business.name}
=====================================================
Dieser Ordner enthält Ihre vollständige Website. Sie besteht aus einfachen Dateien (HTML, kein JavaScript, keine Cookies).
Die Website gehört Ihnen: Sie veröffentlichen sie unter Ihrer Domain bei Ihrem Hosting. S.C.A.L.A. hostet diese Website nicht.

1) WAS HOCHLADEN
   Laden Sie den GESAMTEN Inhalt dieses Ordners in den Hauptordner Ihrer Website hoch (meist "public_html" oder "www").
   Die Datei "index.html" muss im Hauptordner liegen. Diese Textdatei und site.json brauchen Sie nicht hochzuladen.
2) WOHIN
   - Hosting mit FTP/Verwaltungsoberfläche: mit dem Dateimanager oder FileZilla hochladen.
   - Cloudflare Pages, Netlify, GitHub Pages: den Ordner in das Upload-Fenster ziehen.
   Die Datei "_headers" nutzen Cloudflare Pages und Netlify für die Sicherheit; bei anderen Anbietern wird sie ohne Folgen ignoriert.
3) SUCHMASCHINEN
   ${indexable ? 'Die Website ist bereit für Google (indexierbar).' : 'Die Website wurde NICHT INDEXIERBAR (noindex) exportiert: die sichere Wahl, bis Sie die Texte geprüft haben. Gehen Sie zurück zum Editor, bestätigen Sie die zu prüfenden Inhalte, geben Sie die Website-Adresse an und exportieren Sie erneut.'}
4) VOR DER VERÖFFENTLICHUNG PRÜFEN
   [ ] Öffnungszeiten, Preise, Adresse und Telefon stimmen
   [ ] die Seite "Datenschutzerklärung" ist richtig (sie ist eine Vorlage: lassen Sie sie von Ihrer Datenschutzberatung prüfen)
   [ ] die Fotos gehören Ihnen oder Sie dürfen sie verwenden
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] die Texte halten die Werberegeln Ihrer Branche ein (Heil-, Rechts- und Finanzberufe)\n' : ''}5) KONTAKT
   ${site.lead?.mode === 'form' ? 'Das Formular sendet Anfragen an S.C.A.L.A./CRM, das sie an Sie weiterleitet: Ein verbundenes Konto ist nötig.' : `Die Website nutzt ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'E-Mail', site.business.phone && 'Telefon'].filter(Boolean).join(', ')}: keine Einrichtung nötig, keine Daten laufen über uns.`}
6) WEBSITE AKTUALISIEREN
   Öffnen Sie den Editor erneut, entpacken Sie die ZIP-Datei, wählen Sie "Heruntergeladene Website erneut öffnen", laden Sie "site.json", ändern, exportieren und die Dateien neu hochladen.
${baseUrl ? `\nAngegebene Adresse: ${baseUrl}\n` : ''}`

const guideFr = (site, baseUrl, indexable) => `PUBLIEZ VOTRE SITE — ${site.business.name}
=====================================================
Ce dossier contient votre site complet. Il est composé de fichiers simples (HTML, sans JavaScript, sans cookies).
Le site est à vous : vous le publiez sur votre domaine et votre hébergement. S.C.A.L.A. n’héberge pas ce site.

1) QUOI ENVOYER
   Envoyez TOUT le contenu de ce dossier dans le dossier principal de votre site (en général "public_html" ou "www").
   Le fichier "index.html" doit se trouver dans le dossier principal. Inutile d’envoyer ce fichier texte ou site.json.
2) OÙ
   - Hébergement avec FTP/panneau : envoyez avec le gestionnaire de fichiers ou FileZilla.
   - Cloudflare Pages, Netlify, GitHub Pages : glissez le dossier sur l’écran d’envoi.
   Le fichier "_headers" sert à la sécurité sur Cloudflare Pages et Netlify ; les autres hébergeurs l’ignorent sans problème.
3) MOTEURS DE RECHERCHE
   ${indexable ? 'Le site est prêt pour Google (indexable).' : 'Le site a été exporté comme NON INDEXABLE (noindex) : c’est le choix sûr tant que vous n’avez pas vérifié les textes. Revenez à l’éditeur, confirmez les contenus à vérifier, indiquez l’adresse du site et exportez à nouveau.'}
4) AVANT DE PUBLIER, VÉRIFIEZ
   [ ] les horaires, prix, adresse et téléphone sont exacts
   [ ] la page "Politique de confidentialité" est correcte (c’est un modèle : faites-la vérifier par la personne qui suit votre conformité)
   [ ] les photos sont les vôtres ou vous avez le droit de les utiliser
${site.compliance?.regulated && site.compliance.regulated !== 'none' ? '   [ ] les textes respectent les règles de communication de votre secteur (professions de santé, juridiques, financières)\n' : ''}5) CONTACTS
   ${site.lead?.mode === 'form' ? 'Le formulaire envoie les demandes à S.C.A.L.A./CRM, qui vous les transmet : un compte connecté est nécessaire.' : `Le site utilise ${[site.business.whatsapp && 'WhatsApp', site.business.email && 'e-mail', site.business.phone && 'téléphone'].filter(Boolean).join(', ')} : aucune configuration, aucune donnée ne passe par nous.`}
6) METTRE LE SITE À JOUR
   Ouvrez à nouveau l’éditeur, décompressez le ZIP, choisissez "Rouvrir un site déjà téléchargé", chargez "site.json", modifiez, exportez et renvoyez les fichiers.
${baseUrl ? `\nAdresse indiquée : ${baseUrl}\n` : ''}`

export const GUIDES = { it: guideIt, en: guideEn, es: guideEs, pt: guidePt, de: guideDe, fr: guideFr }
