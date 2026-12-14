// ClasseStorta content script — pure loader
// Carica sempre l'ultima versione da Greasy Fork. Nessun codice offline incluso.
(function () {
  'use strict';
  const URLS = [
    'https://update.greasyfork.org/scripts/610207/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.user.js',
    'https://greasyfork.org/scripts/610207-classestorta-gui-alternativa-per-classeviva/code/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.user.js'
  ];

  function stripHeader(text) {
    const end = text.indexOf('// ==/UserScript==');
    return end >= 0 ? text.slice(end + '// ==/UserScript=='.length) : text;
  }

  function inject(code) {
    const s = document.createElement('script');
    s.textContent = code;
    (document.head || document.documentElement).appendChild(s);
    s.remove();
  }

  async function load() {
    for (const url of URLS) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) continue;
        const text = await res.text();
        if (!text || text.length < 1000) continue;
        inject(stripHeader(text));
        console.info('[ClasseStorta] loaded from', url);
        return;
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
