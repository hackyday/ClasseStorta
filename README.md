# ClasseStorta

**GUI alternativa moderna, pulita e veloce per [ClasseViva](https://web.spaggiari.eu)**

Userscript open-source (MIT) che sostituisce l'interfaccia ufficiale di ClasseViva con un client web completamente ridisegnato: sidebar fissa, tema dark-first, login rinnovato, dashboard con To-Do e widget, agenda in elenco/calendario, voti con pannello recupero, e molto altro.

> **Autore:** [mirko messina / hackyday](https://github.com/hackyday)  
> **Versione attuale:** 4.7  
> **Licenza:** MIT  
> **Pubblicazione ufficiale:** [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

---

## Download / installazione

| Canale | Link | Note |
|--------|------|------|
| **Userscript (consigliato)** | [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva) | Aggiornamenti automatici con Tampermonkey / Violentmonkey |
| **Estensione Chromium** (loader) | [Release](https://github.com/hackyday/ClasseStorta/releases) → `ClasseStorta-chromium-loader.zip` | Chrome, Edge, Brave, Opera, Arc… (Modalità sviluppatore) |
| **Estensione Firefox** (loader) | [Release](https://github.com/hackyday/ClasseStorta/releases) → `ClasseStorta-firefox-loader.zip` | Firefox (Developer Edition / Nightly per uso permanente) |

Le estensioni sono **solo loader**: scaricano e iniettano sempre l’ultima versione pubblicata su Greasy Fork.  
**Non pubblicare lo script su altre piattaforme** — un solo punto di verità: Greasy Fork.

---

## Installazione userscript

1. Installa [Tampermonkey](https://www.tampermonkey.net/) o [Violentmonkey](https://violentmonkey.github.io/)
2. Installa da [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)
3. Apri [web.spaggiari.eu](https://web.spaggiari.eu)

---

## Estensioni (loader)

### Chromium
1. Scarica e estrai lo ZIP dalla Release
2. `chrome://extensions` → Modalità sviluppatore → Carica estensione non pacchettizzata

### Firefox
1. Scarica e estrai lo ZIP dalla Release
2. `about:debugging#/runtime/this-firefox` → Carica componente aggiuntivo temporaneo → `manifest.json`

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

### Export pagina (Ctrl+S / Cmd+S)
Su **ogni pagina**: JSON, Markdown, CSV, ICS, TXT, HTML, PDF costruiti dai dati della pagina corrente.

### Tema
- **Dark** (predefinito) · **Light** · **Auto**
- Responsive: sidebar → bottom-nav su mobile

---

## Branch del repository

| Branch | Contenuto |
|--------|-----------|
| `main` | Documentazione, licenza, source userscript di riferimento |
| [`extension/chromium`](https://github.com/hackyday/ClasseStorta/tree/extension/chromium) | Estensione loader Manifest V3 |
| [`extension/firefox`](https://github.com/hackyday/ClasseStorta/tree/extension/firefox) | Estensione loader Manifest V2 (Firefox) |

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
- **Distribuzione unica:** Greasy Fork. Le estensioni sono solo loader (versione interna fissa, non legata allo script).

---

## Licenza

MIT © mirko messina / hackyday

---

## Crediti

- Autore: **mirko messina** ([hackyday](https://github.com/hackyday))
- Pubblicato su [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

Se ti è utile, lascia una stella ⭐!
