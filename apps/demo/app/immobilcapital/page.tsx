'use client'

import { useEffect } from 'react'
import './immobilcapital.css'

const BODY_HTML = `
<nav class="nav" id="nav">
  <div class="nav-inner">
    <a href="#hero" class="nav-logo">
      <div class="mark">S</div>
      S.C.A.L.A.<span class="nav-logo-sep">/</span><span class="nav-logo-sub">PropertyOS</span>
    </a>
    <div class="nav-links" id="navLinks">
      <a href="#piattaforma">Cosa funziona</a>
      <a href="#sara">SARA</a>
      <a href="#piano">Piano</a>
      <a href="#pricing">Investimento</a>
      <a href="#privacy">Privacy</a>
      <a href="#contatti" class="nav-cta">Prossimo passo</a>
    </div>
    <button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<section class="hero" id="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-grid" aria-hidden="true"></div>

  <div class="hero-eyebrow">Proposta di pilota — preparata per ImmobilCapital</div>

  <h1>Il portfolio luxury<br><em>in un posto solo,</em><br>con un assistente che risponde.</h1>

  <p class="hero-sub">
    Un pilota di 8 settimane per verificare, sul vostro caso reale, se PropertyOS (immobili, clienti e trattative in più paesi e più valute) e SARA (assistente AI per i contatti) fanno risparmiare tempo e fanno rispondere prima ai compratori internazionali. Vi diciamo subito cosa funziona oggi e cosa no.
  </p>

  <div class="hero-actions">
    <a href="#contatti" class="btn-primary">Il prossimo passo →</a>
    <a href="#pricing" class="btn-secondary">Vedi l'investimento</a>
  </div>

  <div class="hero-stats">
    <div class="hstat">
      <div class="hstat-val">8</div>
      <div class="hstat-label">settimane di pilota</div>
    </div>
    <div class="hstat">
      <div class="hstat-val">4</div>
      <div class="hstat-label">valute: EUR USD GBP CHF</div>
    </div>
    <div class="hstat">
      <div class="hstat-val">5</div>
      <div class="hstat-label">lingue dell'interfaccia</div>
    </div>
    <div class="hstat hstat-roi">
      <div class="hstat-val">30 gg</div>
      <div class="hstat-label">preavviso, nessun vincolo lungo</div>
    </div>
  </div>
</section>

<section id="piattaforma">
  <div class="wrap">
    <div class="section-eyebrow">PropertyOS — cosa funziona oggi</div>
    <h2 class="section-title">Ogni immobile. Ogni cliente.<br>Ogni trattativa. In un posto solo.</h2>
    <p class="section-desc">Descriviamo solo ciò che è in uso oggi nella piattaforma. Quello che manca lo trovate più sotto, senza giri di parole.</p>

    <div class="module-grid">
      <div class="module-card">
        <span class="module-icon">🏛️</span>
        <h3>Portfolio multi-paese</h3>
        <p>Immobili con valuta propria (EUR, USD, GBP, CHF), stato, e il flag "riservato / NDA" per quelli da non mostrare a tutti. Importazione dal vostro elenco in formato CSV.</p>
        <span class="tag">EUR · USD · GBP · CHF</span>
      </div>
      <div class="module-card">
        <span class="module-icon">🎯</span>
        <h3>Clienti e pipeline</h3>
        <p>Ogni contatto con note e fasi della trattativa, dalla prima richiesta al compromesso. Importazione da file CSV.</p>
        <span class="tag">Pipeline a fasi</span>
      </div>
      <div class="module-card">
        <span class="module-icon">🤝</span>
        <h3>Matching compratore ↔ immobile</h3>
        <p>Abbinamento con punteggio su budget, zona, tipologia e parole chiave. Non converte le valute: il confronto del budget va letto con la valuta dell'immobile.</p>
        <span class="tag">Punteggio spiegato</span>
      </div>
      <div class="module-card">
        <span class="module-icon">📅</span>
        <h3>Visite, valutazioni, commissioni</h3>
        <p>Agenda delle visite, valutazioni, commissioni e transazioni nello stesso posto, con l'interfaccia in italiano, inglese, tedesco, spagnolo e portoghese.</p>
        <span class="tag">5 lingue</span>
      </div>
      <div class="module-card">
        <span class="module-icon">📄</span>
        <h3>Registri NDA, cambi e report</h3>
        <p>Tre registri per tenere in ordine NDA, tassi di cambio e report. Oggi sono registri aggiornati a mano: niente firma elettronica, niente PDF automatici, niente cambi in tempo reale.</p>
        <span class="tag">Registri manuali</span>
      </div>
      <div class="module-card">
        <span class="module-icon">🏢</span>
        <h3>Sedi e utenti</h3>
        <p>Più sedi e fino a 10 utenti inclusi nel canone, con dati separati per cliente.</p>
        <span class="tag">Fino a 10 utenti</span>
      </div>
    </div>
  </div>
</section>

<section id="sara">
  <div class="wrap">
    <div class="section-eyebrow">SARA — assistente AI</div>
    <h2 class="section-title">Risponde nella lingua del cliente.<br><em>Con i dati che le carichiamo.</em></h2>
    <p class="section-desc">SARA risponde ai contatti nella loro lingua usando le schede degli immobili, chiede l'NDA per quelli riservati e propone la visita con l'agente. Disponibile in chat e, tramite l'API ufficiale di Meta, su WhatsApp.</p>

    <div class="sara-grid">
      <div>
        <div class="sara-tools">
          <div class="tool-row">
            <span class="tool-name">Risposta multilingue</span>
            <span class="tool-desc">Risponde nella lingua del cliente usando le schede caricate</span>
            <span class="tool-risk risk-low">OGGI</span>
          </div>
          <div class="tool-row">
            <span class="tool-name">Immobili riservati</span>
            <span class="tool-desc">Chiede l'NDA prima di dare indirizzo e dettagli</span>
            <span class="tool-risk risk-low">OGGI</span>
          </div>
          <div class="tool-row">
            <span class="tool-name">Proposta di visita</span>
            <span class="tool-desc">Raccoglie le disponibilità e passa la richiesta all'agente</span>
            <span class="tool-risk risk-low">OGGI</span>
          </div>
          <div class="tool-row">
            <span class="tool-name">WhatsApp ufficiale</span>
            <span class="tool-desc">Collegamento Meta Business, tempi legati alla verifica di Meta</span>
            <span class="tool-risk risk-med">NEL PILOTA</span>
          </div>
        </div>
      </div>

      <div>
        <p style="font-size:15px; color:var(--c-muted); line-height:1.7; margin-bottom:20px;">
          <strong style="color:var(--c-white);">I limiti, detti chiaramente:</strong>
        </p>
        <div class="sara-tools">
          <div class="tool-row">
            <span class="tool-name">Può sbagliare</span>
            <span class="tool-desc">Nel pilota verifichiamo insieme con domande reali e revisione settimanale</span>
            <span class="tool-risk risk-med">LIMITE</span>
          </div>
          <div class="tool-row">
            <span class="tool-name">Su WhatsApp</span>
            <span class="tool-desc">Lavora con le schede caricate, non legge il portfolio in tempo reale; risponde senza approvazione preventiva, l'agente può escluderla per un singolo contatto</span>
            <span class="tool-risk risk-med">LIMITE</span>
          </div>
          <div class="tool-row">
            <span class="tool-name">Pubblicazione portali</span>
            <span class="tool-desc">Idealista, Immobiliare.it e simili: non ancora</span>
            <span class="tool-risk risk-med">NON C'È</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="piano">
  <div class="wrap">
    <div class="section-eyebrow">Piano di lavoro</div>
    <h2 class="section-title">Otto settimane,<br>tempi realistici.</h2>
    <p class="section-desc">Obiettivi e misure del pilota li scriviamo insieme alla partenza.</p>
    <div class="support-levels">
      <div class="support-level">
        <div class="slvl-num">1–2</div>
        <div>
          <div class="slvl-title">Avvio e dati</div>
          <div class="slvl-desc">Utenti e sedi, importazione di portfolio e contatti (CSV), schede immobili per SARA, tono e regole su NDA e riservatezza. Da voi: elenco immobili e contatti in file, un referente operativo, esempi di domande reali.</div>
        </div>
      </div>
      <div class="support-level">
        <div class="slvl-num">2–4</div>
        <div>
          <div class="slvl-title">WhatsApp, prove e formazione</div>
          <div class="slvl-desc">Collegamento di WhatsApp Business con l'API ufficiale, prove interne, due sessioni di formazione del team. Da voi: account Meta Business, un numero dedicato, gli accessi per il collegamento. I tempi dipendono da Meta e dalla verifica dell'account; il collegamento guidato richiede l'approvazione di Meta, altrimenti si usa quello manuale.</div>
        </div>
      </div>
      <div class="support-level">
        <div class="slvl-num">4–8</div>
        <div>
          <div class="slvl-title">Uso reale e bilancio</div>
          <div class="slvl-desc">Uso quotidiano con revisione settimanale delle conversazioni e dei risultati, poi bilancio finale insieme. Da voi: 20–30 minuti a settimana.</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="pricing">
  <div class="wrap">
    <div class="section-eyebrow">Investimento · IVA esclusa</div>
    <h2 class="section-title">Canone fisso,<br>modifiche solo se le chiedete.</h2>

    <div class="pricing-ramp">
      <div class="ramp-phase">
        <div class="phase-period">Setup · una tantum</div>
        <div>
          <div class="phase-name">Configurazione e messa in uso</div>
          <div class="phase-desc">Avvio, importazione dati, schede per SARA, collegamento WhatsApp, formazione.
            <div class="phase-dilazione">
              <span class="dil-badge">💳 In due tempi</span>
              <span class="dil-text">50% all'avvio · 50% alla messa in uso (settimana 4)</span>
            </div>
          </div>
        </div>
        <div class="phase-price dim">€ 3.500</div>
      </div>
      <div class="ramp-phase">
        <div class="phase-period">Dal go-live</div>
        <div>
          <div class="phase-name">Canone mensile fisso</div>
          <div class="phase-desc">Hosting, aggiornamenti, controllo mensile di SARA su campioni di conversazioni, rapporto mensile, assistenza e correzione dei nostri errori. Fino a 10 utenti. Nessun altro costo fisso.</div>
        </div>
        <div>
          <div class="phase-price" style="color:var(--c-teal);">€ 450<small>/mese</small></div>
          <div class="phase-price-note">IVA esclusa</div>
        </div>
      </div>
      <div class="ramp-phase">
        <div class="phase-period">Solo se le chiedete</div>
        <div>
          <div class="phase-name">Modifiche e richieste nuove</div>
          <div class="phase-desc">Stima scritta delle ore prima, approvazione con una mail, mai oltre la stima senza avvisarvi. Pacchetto da 16 ore a € 85/ora (€ 1.360), valido 6 mesi.</div>
        </div>
        <div class="phase-price dim">€ 90<small>/ora</small></div>
      </div>
      <div class="ramp-phase">
        <div class="phase-period">Costi Meta</div>
        <div>
          <div class="phase-name">Messaggi WhatsApp</div>
          <div class="phase-desc">A consumo, secondo il listino Meta, senza ricarico da parte nostra.</div>
        </div>
        <div class="phase-price dim">A consumo</div>
      </div>
    </div>

    <div class="urgency-box" style="margin-top:28px;">
      <div class="urgency-icon">🤝</div>
      <div class="urgency-body">
        <div class="urgency-title">Uscita senza vincoli lunghi</div>
        <div class="urgency-list">
          <div class="urgency-item"><span class="ui-check">✓</span> Al termine delle 8 settimane decidiamo insieme se proseguire.</div>
          <div class="urgency-item"><span class="ui-check">✓</span> Se non proseguite, non sono dovuti altri canoni oltre a quelli maturati e al setup.</div>
          <div class="urgency-item"><span class="ui-check">✓</span> Dopo il pilota: recesso con 30 giorni di preavviso. Nessun vincolo pluriennale.</div>
        </div>
      </div>
    </div>
    <p class="section-desc" style="margin-top:20px;">Per riferimento, il listino pubblico self-service è Growth € 97 e Scale € 197 al mese. L'offerta per ImmobilCapital è su misura: configurazione, importazione dati, collegamento WhatsApp, assistenza diretta.</p>
  </div>
</section>

<section id="privacy">
  <div class="wrap">
    <div class="section-eyebrow">Dati e privacy</div>
    <h2 class="section-title">Dove stanno i dati,<br>e chi li elabora.</h2>
    <div class="module-grid">
      <div class="module-card">
        <span class="module-icon">🇪🇺</span>
        <h3>Server in UE</h3>
        <p>Il server di produzione è in UE (Hetzner, Helsinki), con dati separati per cliente.</p>
      </div>
      <div class="module-card">
        <span class="module-icon">🧠</span>
        <h3>Fornitori di modelli linguistici</h3>
        <p>Le conversazioni gestite da SARA sono elaborate da fornitori di modelli linguistici, anche fuori UE. Prima della firma vi inviamo l'elenco aggiornato dei fornitori e un contratto di trattamento dati (DPA); se serve limitare i fornitori, lo valutiamo insieme.</p>
      </div>
    </div>
  </div>
</section>

<section id="contatti">
  <div class="wrap">
    <div class="section-eyebrow">Prossimo passo</div>
    <h2 class="section-title">Parliamone.</h2>
    <p class="section-desc">Conferma entro il 31/01/2027 e una call tecnica di 30 minuti con il vostro referente operativo per il formato dei dati.</p>

    <div class="contact-grid">
      <div class="contact-card contact-card-primary">
        <h3>✉️ Scrivimi</h3>
        <p>Alessandro Binda, S.C.A.L.A. — per confermare il pilota o per qualsiasi domanda.</p>
        <a href="mailto:ale@get-scala.com" class="btn-primary">ale@get-scala.com →</a>
      </div>
      <div class="contact-card">
        <h3>🖥️ Demo guidata</h3>
        <p>Ve la mostro dal vivo nella nostra call, con dati dimostrativi inventati. Nessun accesso da attivare.</p>
      </div>
    </div>
  </div>
</section>

<footer class="site-footer">
  <div class="wrap">
    <p>S.C.A.L.A. Sistema Operativo AI · <a href="mailto:ale@get-scala.com">ale@get-scala.com</a> · <a href="https://get-scala.com">get-scala.com</a></p>
    <p style="margin-top:6px;">Proposta riservata a ImmobilCapital · dicembre 2026 · valida fino al 31/01/2027 · prezzi IVA esclusa</p>
    <p style="margin-top:6px;">Descrive il servizio come funziona al 16/12/2026. S.C.A.L.A. è una ditta individuale (P.IVA 14153960969, Milano). Dati dimostrativi usati nella demo: inventati.</p>
  </div>
</footer>
`

export default function ImmobilCapitalPage() {
  useEffect(() => {
    const nav = document.getElementById('nav')
    const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    const toggle = document.getElementById('navToggle')
    const links = document.getElementById('navLinks')
    const onToggle = () => {
      const open = links?.classList.toggle('open')
      toggle?.setAttribute('aria-expanded', String(open))
    }
    toggle?.addEventListener('click', onToggle)
    links?.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => { links.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false') })
    )

    return () => {
      window.removeEventListener('scroll', onScroll)
      toggle?.removeEventListener('click', onToggle)
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
}
