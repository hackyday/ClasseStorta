# ClasseStorta — Estensione Firefox (loader)

Estensione **loader** per Firefox.

Non contiene il codice dell’interfaccia: al caricamento di ClasseViva scarica e inietta **sempre l’ultima versione** pubblicata su [Greasy Fork](https://greasyfork.org/en/scripts/610207-classestorta-gui-alternativa-per-classeviva).

## Installazione (temporanea / Developer Edition)

1. Estrai questo ZIP
2. Apri `about:debugging#/runtime/this-firefox`
3. **Carica componente aggiuntivo temporaneo…** → seleziona `manifest.json`

> Su Firefox stabile le estensioni non firmate richiedono Developer Edition / Nightly per uso permanente.

## Perché un loader?

- Un solo punto di pubblicazione dello script: **Greasy Fork**
- Aggiornamenti automatici senza dover rilasciare nuove versioni dell’estensione
- Stesso codice esatto del userscript

## Permessi

- `https://*.spaggiari.eu/*`
- `https://update.greasyfork.org/*` e `https://greasyfork.org/*`
- `storage`

## Licenza

MIT © mirko messina / hackyday
