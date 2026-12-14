// ClasseStorta content script
// Carica lo script incluso nell'estensione (compatibile MV3 + CSP).
(function () {
  'use strict';
  const s = document.createElement('script');
  s.src = chrome.runtime.getURL('script.js');
  s.onload = () => s.remove();
  (document.head || document.documentElement).appendChild(s);
})();
