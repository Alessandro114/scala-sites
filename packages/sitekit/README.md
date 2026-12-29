# @scala-sites/sitekit

Motore a sezioni guidato da dati: **un sito = un JSON**, un renderer unico lo trasforma in HTML statico (nessun JavaScript al browser, CSS inline, nessuna risorsa di terzi). Zero dipendenze.

```bash
node --test tests/                                  # 32 test (+6 con Postgres usa e getta: SITEKIT_PG_URL)
node bin/sitekit.mjs build-samples ./out            # 10 siti di esempio fittizi + audit
node bin/sitekit.mjs preview ./out/ristorante 8101  # anteprima locale, X-Robots-Tag: noindex
```

- `src/schema.mjs` modello + validazione (recensioni solo con fonte e consenso, foto solo caricate, `indexable` solo se revisionato)
- `src/render.mjs` renderer; `src/theme.mjs` temi (token S.C.A.L.A. + 6 palette cliente, contrasto >= 4,5:1 verificato nei test)
- `src/draft.mjs` fatti -> bozza; l'AI e' opzionale e inietta solo testo, con filtro anti-invenzione; tutto cio' che scrive e' "da verificare"
- `src/guard.mjs` moderazione, quote, `canPublish` (disattivato in beta), token di anteprima, `auditHtml`
- `src/lead.mjs` + `sql/` contratto form -> CRM con consenso GDPR (proposta, non applicata a nessun DB)

I test E2E richiedono Chromium (`SITEKIT_CHROME`), `playwright-core` (`SITEKIT_PW_PKG`) e `pg` (`SITEKIT_PG_PKG`) installati fuori dal repo: il pacchetto non ha dipendenze.

## Conservazione delle richieste dal modulo (modulo NON attivo)
Il testo legale in uso (`src/legal-paesi.mjs`) promette: richieste e prove di consenso conservate 24 mesi dall'invio, poi cancellate. `src/lead.mjs` mette la scadenza su ogni richiesta e `purgeExpiredLeadEvents(client, { tenantId?, now? })` cancella le righe scadute di `site_lead_events`, restituendo i `contactIds` coinvolti.

Prima di attivare il modulo serve ancora:
1. **Chi lancia la cancellazione e quando**: un job giornaliero nel backend (cron), con il ruolo proprietario della tabella oppure un `tenantId` alla volta (un ruolo soggetto a RLS senza tenant cancella 0 righe in silenzio). Registrare `deleted`; allarme se il job non gira.
2. **Contatti CRM**: il job non li tocca. Ogni richiesta crea un contatto (`source='site_form'`) che, con `notes` (il messaggio), resta dopo la cancellazione dell'evento. Decidere col titolare: per i `contactIds` restituiti senza altre richieste o rapporti successivi, cancellare o anonimizzare contatto e messaggio; chi è diventato cliente ha un'altra base giuridica e resta.
3. **Prove di consenso in `consent_history`**: stesso periodo secondo il testo; oggi nessun codice le cancella.

## Note legali per paese
`src/legal-paesi.mjs` (copia senza modifiche del file della chat legale) genera l'informativa e la pagina `note-legali/`. `missingFields(site)` non vuoto = il sito non si scarica.

## Editor self-service (modello "esporta e pubblica sul tuo dominio")
```bash
node bin/sitekit.mjs editor 8110      # http://127.0.0.1:8110/editor/ — tutto nel browser, nessun dato inviato
SITEKIT_E2E=1 node --test tests/editor.e2e.test.mjs   # E2E in Chromium headless locale
```

## Data coverage

S.C.A.L.A. Score holds about 249 million company records from public registries and open data in 264 countries (home page of [score.get-scala.com](https://score.get-scala.com): "Data from official registries in 264 countries · 249,353,619 companies", checked 03/11/2026). Not all records have financial data, and coverage varies by country: revenue, employees and score are shown only where the source publishes them. Always check each field before relying on it.
