# ClasseStorta

**GUI alternativa moderna, pulita e veloce per [ClasseViva](https://web.spaggiari.eu)**

Userscript open-source (MIT) che sostituisce l'interfaccia ufficiale di ClasseViva con un client web completamente ridisegnato: sidebar fissa, tema dark-first, login rinnovato, dashboard con To-Do e widget, agenda in elenco/calendario, voti con pannello recupero, e molto altro.

> **Autore:** [mirko messina / hackyday](https://github.com/hackyday)  
> **Versione attuale:** 4.6  
> **Licenza:** MIT  
> **Script completo:** [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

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
Pagine supportate:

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
- Orologio e indicatori rapidi

### Agenda
- Vista **Elenco** e vista **Calendario mensile**
- Filtri e ricerca per materia / argomento / verifica
- Evidenziazione automatica delle **verifiche** e interrogazioni
- Checkbox per segnare i compiti come completati
- Navigazione mese precedente/successivo

### Voti + Pannello Recupero
- Elenco voti con fascia colore (verde / ambra / rosso)
- Medie per periodo
- **Pannello recupero** che calcola quanti voti servono per raggiungere la sufficienza
- Filtri per materia e periodo

### Altre sezioni migliorate
- **Lezioni**: docenti mostrati come co-autori
- **Bacheca**: layout a schede leggibili
- **Assenze**: riepilogo chiaro e ordinato
- **Note disciplinari**: visualizzazione pulita
- **Materiali**: accesso rapido ai file

### Tema e personalizzazione
- **Dark** (predefinito) · **Light** · **Auto** (segue il sistema)
- Font Inter + JetBrains Mono
- Design system coerente (indigo, verde, ambra, rosso)
- Sidebar che diventa bottom-nav su mobile (`max-width: 780px`)

### Extra
- Possibilità di tornare al **sito originale** in un click
- Tutte le preferenze salvate in `localStorage` (`cm-*`)
- Nessuna richiesta di permessi speciali (`@grant none`)
- Funziona su tutti i sottodomini `*.spaggiari.eu`

---

## Installazione

1. Installa un gestore di userscript:
   - [Tampermonkey](https://www.tampermonkey.net/) (consigliato)
   - [Violentmonkey](https://violentmonkey.github.io/)
   - [Greasemonkey](https://www.greasespot.net/)

2. **Installa lo script completo da Greasy Fork** (consigliato — aggiornamenti automatici):

   → [**ClasseStorta su Greasy Fork**](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

3. Vai su [web.spaggiari.eu](https://web.spaggiari.eu) e accedi.  
   L'interfaccia ClasseStorta si attiverà automaticamente.

---

## Come disattivare / tornare all'originale

- Nella sidebar clicca **"Sito originale"**
- Oppure disattiva lo script dal gestore di userscript

---

## Struttura del progetto

```
ClasseStorta/
├── ClasseStorta.user.js   # Puntatore + metadati (sorgente completo su Greasy Fork)
├── LICENSE               # MIT
└── README.md             # Questo file
```

Il sorgente completo (~100 KB) viene mantenuto e aggiornato su **Greasy Fork**.  
Questo repository è la home GitHub del progetto e contiene la documentazione di tutte le funzionalità.

---

## Tecnologie

- Vanilla JavaScript (IIFE)
- Shadow DOM per isolamento CSS
- CSS custom properties + temi
- `localStorage` per preferenze e To-Do
- Font Google (Inter, JetBrains Mono)

---

## Note importanti

- ClasseStorta **non** modifica i dati sul server: legge e presenta solo ciò che ClasseViva già espone.
- È un progetto non ufficiale e indipendente da Spaggiari.
- Compatibile con account Famiglia e (parzialmente) Studenti, a seconda delle pagine esposte.

---

## Licenza

MIT © mirko messina / hackyday

---

## Crediti

- Autore: **mirko messina** ([hackyday](https://github.com/hackyday))
- Pubblicato originariamente su [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva)

Se ti è utile, lascia una stella ⭐ e segnala eventuali bug o miglioramenti!
