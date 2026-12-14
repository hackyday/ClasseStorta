# ClasseStorta — Estensione Chromium (loader)

Estensione **loader** per browser basati su Chromium (Chrome, Edge, Brave, Opera, Arc, Vivaldi…).

Non contiene il codice dell’interfaccia: al caricamento di ClasseViva scarica e inietta **sempre l’ultima versione** pubblicata su [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva).

## Installazione (modalità sviluppatore)

1. Estrai questo ZIP
2. Apri `chrome://extensions` (o `edge://extensions`, ecc.)
3. Attiva **Modalità sviluppatore**
4. **Carica estensione non pacchettizzata** → seleziona questa cartella

## Perché un loader?

- Un solo punto di pubblicazione dello script: **Greasy Fork**
- Aggiornamenti automatici senza dover rilasciare nuove versioni dell’estensione
- Stesso codice esatto del userscript

## Permessi

- `https://*.spaggiari.eu/*` — per iniettare l’interfaccia
- `https://update.greasyfork.org/*` e `https://greasyfork.org/*` — per scaricare lo script
- `storage` — preferenze locali

## Licenza

MIT © mirko messina / hackyday
