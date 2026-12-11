# ClasseStorta v4.7 — Release notes

## Novità principale

### Export pagina con **Ctrl+S** / **Cmd+S**
Su ogni schermata dell'interfaccia (dashboard, voti, agenda, lezioni, materiali, bacheca, assenze, note, profilo…):

1. Premi **Ctrl+S** (Windows/Linux) o **Cmd+S** (macOS)
2. Si apre un popup con formati utili **per quella pagina**
3. Scarichi un file **personalizzato** costruito dai dati reali della pagina (non un dump generico mal formattato)

Formati supportati (dipendono dal contesto):

| Formato | Quando |
|--------|--------|
| **JSON** | Sempre — dati strutturati |
| **Markdown (.md)** | Sempre — leggibile, Notion/Obsidian |
| **CSV** | Voti, agenda, tabelle, todo, profilo |
| **ICS** | Agenda — import calendario |
| **TXT** | Sempre — testo semplice |
| **HTML** | Sempre — pagina pulita |
| **PDF (stampa)** | Sempre — apre stampa → *Salva come PDF* |

I nomi file includono pagina e data (`ClasseStorta_valutazioni_2026-12-11.json`, ecc.).

## Pacchetti

| File | Piattaforma |
|------|-------------|
| `ClasseStorta-userscript-v4.7.user.js` | Tampermonkey / Violentmonkey / Greasemonkey |
| `ClasseStorta-chromium-v4.7.zip` | Chrome, Edge, Brave, Opera, Arc, Vivaldi (Manifest V3, offline) |
| `ClasseStorta-firefox-v4.7.zip` / `.xpi` | Firefox (Manifest V2, offline) |

## Changelog 4.7

- **Ctrl/Cmd+S**: popup export multi-formato contestuale
- Estrattori dedicati per voti (con medie), agenda, dashboard (todo), profilo e tabelle generiche
- ICS per eventi agenda
- PDF via finestra di stampa del browser (nessuna libreria esterna)
- UI del modal allineata al tema dark/light di ClasseStorta
- Versione **4.7** su userscript ed estensioni

## Branch correlati

- [`extension/chromium`](https://github.com/hackyday/ClasseStorta/tree/extension/chromium)
- [`extension/firefox`](https://github.com/hackyday/ClasseStorta/tree/extension/firefox)
