# ClasseStorta

**GUI alternativa moderna, pulita e veloce per [ClasseViva](https://web.spaggiari.eu)**

Userscript e **estensioni browser** open-source (MIT) che sostituiscono l'interfaccia ufficiale di ClasseViva con un client web completamente ridisegnato: sidebar fissa, tema dark-first, login rinnovato, dashboard con To-Do e widget, agenda in elenco/calendario, voti con pannello recupero, e molto altro.

> **Autore:** [mirko messina / hackyday](https://github.com/hackyday)
> **Versione del sorgente nel repository:** 4.7
> **Ultima release distribuita:** 4.6
> **Licenza:** MIT
> **Sorgente completo:** [`ClasseStorta.user.js`](ClasseStorta.user.js)
> **Installazione con aggiornamenti automatici:** [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

---

## Download / versioni

| Versione | Branch / link | Formato |
|----------|---------------|---------|
| **Userscript** | [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva) | `.user.js` (Tampermonkey / Violentmonkey) |
| **Chromium** (Chrome, Edge, Brave, Opera, Arc…) | branch [`extension/chromium`](https://github.com/hackyday/ClasseStorta/tree/extension/chromium) | Manifest V3 |
| **Firefox** | branch [`extension/firefox`](https://github.com/hackyday/ClasseStorta/tree/extension/firefox) | Manifest V2 + gecko id |

I pacchetti offline completi (`.zip` / `.xpi` con `content.js` integrato) sono nella **Release v4.6** (o generabili dalle cartelle dei branch).
La scorciatoia di esportazione descritta qui è nel sorgente 4.7; la release 4.6 e la copia pubblicata su Greasy Fork devono essere aggiornate per includerla nelle installazioni già distribuite.

---

## Installazione

### 1. Userscript (consigliato per aggiornamenti automatici)

1. Installa [Tampermonkey](https://www.tampermonkey.net/) o [Violentmonkey](https://violentmonkey.github.io/)
2. Installa da [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)
3. Apri [web.spaggiari.eu](https://web.spaggiari.eu)

### 2. Estensione Chromium

1. Scarica / clona il branch `extension/chromium`, **oppure** estrai lo zip della release
2. Apri `chrome://extensions` (o `edge://extensions`)
3. Attiva **Modalità sviluppatore**
4. **Carica estensione non pacchettizzata** → seleziona la cartella dell'estensione

### 3. Estensione Firefox

1. Scarica / clona il branch `extension/firefox`, **oppure** usa il file `.xpi` della release
2. Apri `about:debugging#/runtime/this-firefox`
3. **Carica componente aggiuntivo temporaneo…** → seleziona `manifest.json`

> Per uso permanente su Firefox stabile le estensioni non firmate possono richiedere Developer Edition / Nightly.

---

## Perché ClasseStorta?

L'interfaccia ufficiale di ClasseViva è spesso lenta, datata e poco leggibile su desktop.  
ClasseStorta:

- Nasconde header, sidebar e footer originali
- Inietta un'interfaccia moderna in **Shadow DOM** (isolamento totale degli stili)
- Mantiene tutte le funzionalità del registro ufficiale
- Aggiunge strumenti pensati dagli studenti (To-Do, checklist compiti, recupero voti, filtri intelligenti)

---

## Funzionalità principali

### Login rinnovato
- Schermata di accesso moderna e centrata
- Supporto completo a **credenziali**, **SPID** e **CIE**
- Toggle visibilità password
- Gestione cookie e messaggi di errore nativi
- Tema chiaro/scuro anche in fase di login

### Sidebar fissa + navigazione

| Sezione           | Descrizione                            |
|-------------------|----------------------------------------|
| **Dashboard**     | Panoramica rapida della giornata       |
| **Voti**          | Elenco completo + medie + recupero     |
| **Agenda**        | Compiti e eventi (elenco o calendario) |
| **Lezioni**       | Argomenti con docenti raggruppati      |
| **Materiali**     | Didattica / file caricati              |
| **Bacheca**       | Circolari e avvisi                     |
| **Assenze**       | Assenze, ritardi e uscite              |
| **Note**          | Note disciplinari                      |
| **Oggi a scuola** | Situazione del giorno                  |
| **Profilo**       | Dati anagrafici e impostazioni         |

### Dashboard intelligente
- Ultimi voti in striscia colorata
- Compiti da oggi in poi (con checkbox "fatto")
- **To-Do List** personale (salvata in `localStorage`)
- Widget del registro ufficiale riadattati

### Agenda
- Vista **Elenco** e vista **Calendario mensile**
- Filtri e ricerca per materia / argomento / verifica
- Evidenziazione automatica delle **verifiche**
- Checkbox compiti completati

### Voti + Pannello Recupero
- Fascia colore (verde / ambra / rosso)
- Medie per periodo
- **Pannello recupero** (voti necessari per la sufficienza)

### Tema
- **Dark** (predefinito) · **Light** · **Auto**
- Responsive: sidebar → bottom-nav su mobile

### Esportazione della pagina
- Premi **Ctrl+S** (o **⌘+S** su Mac) in una pagina di ClasseStorta per aprire il selettore di esportazione.
- Scarica i dati della sezione corrente, rispettando i contenuti e i filtri visualizzati, in **JSON**, **Markdown**, **CSV**, **HTML** o **testo**.
- Per il **PDF** si apre la finestra di stampa del browser: scegli “Salva come PDF”.
- L’esportazione viene generata nel browser e non invia i dati a servizi esterni.

---

## Branch del repository

| Branch | Contenuto |
|--------|-----------|
| `main` | Userscript completo, documentazione e licenza |
| [`extension/chromium`](https://github.com/hackyday/ClasseStorta/tree/extension/chromium) | Estensione Manifest V3 |
| [`extension/firefox`](https://github.com/hackyday/ClasseStorta/tree/extension/firefox) | Estensione Manifest V2 (Firefox) |

---

## Tecnologie

- Vanilla JavaScript (IIFE)
- Shadow DOM per isolamento CSS
- CSS custom properties + temi
- `localStorage` per preferenze e To-Do

---

## Note importanti

- ClasseStorta **non** modifica i dati sul server: legge e presenta solo ciò che ClasseViva già espone.
- Progetto non ufficiale e indipendente da Spaggiari.
- Compatibile con account Famiglia e (parzialmente) Studenti.

---

## Licenza

MIT © mirko messina / hackyday

---

## Crediti

- Autore: **mirko messina** ([hackyday](https://github.com/hackyday))
- Pubblicato originariamente su [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

Se ti è utile, lascia una stella ⭐!
