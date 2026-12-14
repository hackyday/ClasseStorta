// ClasseStorta content script — pure loader
// Carica sempre l'ultima versione da Greasy Fork.
// Esegue nel mondo isolato del content script (bypass CSP della pagina).
(function () {
  'use strict';

  const URLS = [
    'https://update.greasyfork.org/scripts/610207/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.user.js',
    'https://greasyfork.org/scripts/610207-classestorta-gui-alternativa-per-classeviva/code/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.user.js'
  ];

  function stripHeader(text) {
    const end = text.indexOf('// ==/UserScript==');
    return end >= 0 ? text.slice(end + '// ==/UserScript=='.length).trim() : text;
  }

  function run(code) {
    // Esegue nel contesto del content script (isolated world).
    // La CSP della pagina non si applica qui.
    try {
      // new Function evita alcuni warning di "eval" e mantiene lo scope pulito
      const fn = new Function(code);
      fn();
      return true;
    } catch (e) {
      console.error('[ClasseStorta] errore durante l\'esecuzione:', e);
      return false;
    }
  }

  async function load() {
    for (const url of URLS) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) continue;
        const text = await res.text();
        if (!text || text.length < 1000) continue;

        const code = stripHeader(text);
        if (run(code)) {
          console.info('[ClasseStorta] loaded from', url);
          return;
        }
      } catch (e) {
        console.warn('[ClasseStorta] fetch failed', url, e);
      }
    }
    console.error('[ClasseStorta] impossibile caricare lo script da Greasy Fork. Controlla la connessione o installa il userscript da Greasy Fork.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
