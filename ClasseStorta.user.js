// ==UserScript==
// @name         ClasseStorta — GUI alternativa per ClasseViva
// @namespace    ClasseStorta-userscript
// @version      4.7
// @author       mirko messina
// @license      MIT
// @icon         https://www.google.com/s2/favicons?sz=64&domain=spaggiari.eu
// @description  Interfaccia moderna, pulita e veloce per ClasseViva: login, agenda, voti, lezioni, compiti, bacheca, assenze, note, dashboard e profilo
// @match        https://*.spaggiari.eu/fe/fam/*
// @match        https://*.spaggiari.eu/home/app/default/*
// @match        https://*.spaggiari.eu/auth/*
// @match        https://*.spaggiari.eu/
// @grant        none
// @run-at       document-idle
// @downloadURL https://update.greasyfork.org/scripts/610207/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.user.js
// @updateURL https://update.greasyfork.org/scripts/610207/ClasseStorta%20%E2%80%94%20GUI%20alternativa%20per%20ClasseViva.meta.js
// ==/UserScript==

(function () {
  'use strict';

  const PAGINE = [
    ['dashboard', 'Dashboard'],
    ['valutazioni', 'Voti'],
    ['agenda', 'Agenda'],
    ['lezioni', 'Lezioni'],
    ['didattica', 'Materiali'],
    ['old_bacheca', 'Bacheca'],
    ['assenze', 'Assenze'],
    ['note_disciplinari', 'Note'],
    ['oas', 'Oggi a scuola'],
    ['profile', 'Profilo'],
  ];

  const ICONE = {
    logo: 'M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5',
    dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    valutazioni: 'M18 20V10M12 20V4M6 20v-6',
    agenda: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    lezioni: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
    didattica: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    old_bacheca: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0',
    assenze: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 8l5 5M22 8l-5 5',
    note_disciplinari: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v4M12 16h.01',
    oas: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
    profile: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    tema: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
    esterno: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3',
    esci: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    cerca: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
    utente: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    lucchetto: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z',
    occhio: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    occhioNo: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22',
    freccia: 'M5 12h14M12 5l7 7-7 7',
    globo: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
    scudo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    giu: 'M6 9l6 6 6-6',
    chiudi: 'M18 6L6 18M6 6l12 12',
    piu: 'M12 5v14M5 12h14',
    cestino: 'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    orologio: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
    target: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  };

  const TIPI = { aghw: 'Compito', agnt: 'Annotazione', agcr: 'Aula' };
  const VERIFICA = /verific|interrogazion|\btest\b|compito in classe|\bprova\b/i;

  const salva = (k, v) => { try { localStorage.setItem('cm-' + k, JSON.stringify(v)); } catch (e) {} };
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem('cm-' + k)) ?? d; } catch (e) { return d; } };

  let attiva = leggi('attiva', true);
  let vista = leggi('vista', 'dafare');
  let modoAgenda = leggi('modo-agenda', 'lista'); // 'lista' | 'calendario'
  let giornoCal = '';
  let fatti = leggi('fatti', {});
  let todos = leggi('todos', [
    { id: 1, testo: 'Controllare i compiti per domani', fatto: false },
  ]);
  let tema = leggi('tema', 'dark'); // ClasseStorta nasce dark-first
  let cerca = '';
  let firma = '';
  let eventi = [];
  let ultima = '';
  let chiaveFiltri = '';
  let filtri = [];
  const ppFatto = new Set();

  function el(tag, props = {}, ...figli) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...figli.filter(Boolean));
    return n;
  }

  function icona(nomeIcona, size = 18) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', ICONE[nomeIcona] || '');
    svg.append(path);
    return svg;
  }

  // ---------- Utilità ----------
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const piuGiorni = (data, n) => { const d = new Date(data + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); };
  const testoDi = n => ((n && (n.innerText ?? n.textContent)) || '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const visibile = n => !!(n && n.isConnected && n.offsetParent !== null && getComputedStyle(n).visibility !== 'hidden');
  const dmy = s => { const m = (s || '').match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; };
  const dataFlessibile = s => {
    s = (s || '').trim();
    if (/^oggi/i.test(s)) return iso(new Date());
    if (/^domani/i.test(s)) return piuGiorni(iso(new Date()), 1);
    return dmy(s);
  };
  const formato = (data, opz) => new Date(data + 'T12:00').toLocaleDateString('it-IT', opz);
  const tinta = nome => [...nome.toLowerCase()].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  function quando(data) {
    const n = Math.round((new Date(data + 'T12:00') - new Date(iso(new Date()) + 'T12:00')) / 864e5);
    return n === 0 ? 'Oggi' : n === 1 ? 'Domani' : n > 1 ? `Tra ${n} giorni` : '';
  }

  function impostaValoreNativo(elOrig, val, isSelect = false) {
    if (!elOrig) return;
    const proto = isSelect ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(elOrig, val);
    else elOrig.value = val;
    elOrig.dispatchEvent(new Event('input', { bubbles: true }));
    elOrig.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function votoNum(s) {
    const m = (s || '').trim().match(/^(\d+(?:[.,]\d+)?)\s*([½+\-–−])?$/);
    if (!m) return null;
    let n = parseFloat(m[1].replace(',', '.'));
    if (m[2] === '½') n += 0.5; else if (m[2] === '+') n += 0.25; else if (m[2]) n -= 0.25;
    return n;
  }
  const fmt = n => n.toFixed(2).replace(/\.00$/, '').replace('.', ',');
  function fasciaVoto(n) {
    if (n === null) return 'neutro';
    if (n >= 6) return 'ok';
    if (n >= 5.5) return 'warn';
    return 'no';
  }

  const etichetta = nome => {
    const t = el('span', { className: 'tag', textContent: (nome || '').toLowerCase() });
    t.style.setProperty('--h', tinta(nome || ''));
    return t;
  };
  const nome = s => s && el('span', { className: 'cap', textContent: s.toLowerCase() });
  const riga = (...n) => el('div', { className: 'riga' }, ...n);
  const chip = (testo, tipo = '') => el('span', { className: 'chip ' + tipo, textContent: testo });
  const par = (testo, cls = '') => testo ? el('p', { className: cls, textContent: testo }) : null;
  const stat = (valore, label, cls = '', perc = null) => el('div', { className: 'stat ' + cls },
    el('span', { textContent: label }),
    el('b', { textContent: valore }),
    perc !== null && el('div', { className: 'barra-voto' },
      el('i', { style: `width:${Math.min(100, Math.max(0, perc))}%` }))
  );

  function bottoni(cella, nomeFisso) {
    if (!cella) return null;
    const wrap = el('div', { className: 'azioni' });

    cella.el.querySelectorAll('.dropdown, .btn-group').forEach(dd => {
      const toggle = dd.querySelector('.dropdown-toggle, [data-toggle="dropdown"], [data-bs-toggle="dropdown"]');
      const voci = [...dd.querySelectorAll('.dropdown-menu a, .dropdown-menu button, .dropdown-item')].filter(v => testoDi(v));
      if (!toggle || !voci.length) return;
      const box = el('div', { className: 'dd-wrap' });
      const menu = el('div', { className: 'dd-menu', hidden: true },
        ...voci.map(v => el('button', {
          className: 'dd-item', type: 'button', textContent: testoDi(v),
          onclick: e => { e.stopPropagation(); menu.hidden = true; v.click(); },
        }))
      );
      const btn = el('button', {
        className: 'b p', type: 'button',
        onclick: e => {
          e.stopPropagation();
          const aperto = !menu.hidden;
          chiudiTuttiMenu();
          menu.hidden = aperto;
        },
      }, el('span', { textContent: testoDi(toggle) || nomeFisso || 'Opzioni' }), icona('giu', 14));
      box.append(btn, menu);
      wrap.append(box);
    });

    const orig = [...cella.el.querySelectorAll('a, button')].filter(b =>
      !b.closest('.dropdown-menu') &&
      !b.matches('.dropdown-toggle, [data-toggle="dropdown"], [data-bs-toggle="dropdown"]')
    );
    orig.forEach((b, i) => {
      const txt = nomeFisso ? (orig.length > 1 ? `${nomeFisso} ${i + 1}` : nomeFisso)
        : (testoDi(b) || b.title || b.getAttribute('aria-label') || `Apri ${i + 1}`);
      wrap.append(el('button', {
        className: 'b p', type: 'button', textContent: txt,
        disabled: !!b.disabled || b.classList.contains('disabled'),
        onclick: () => b.click(),
      }));
    });

    return wrap.children.length ? wrap : null;
  }

  // ---------- Stile ----------
  const stilePagina = el('style', { textContent: `
    html.cvx-on .hd, html.cvx-on .sb, html.cvx-on .footer { display: none !important; }
    html.cvx-on .layout-wrapper { margin-left: 244px; }
    html.cvx-on .page-content-scroll { font-size: 1.06rem; }
    html.cvx-login-on { overflow: hidden !important; }
    html.cvx-login-on #cookieInfo:not(.cvx-cookie-open) { display: none !important; }
    html.cvx-login-on #cookieInfo.cvx-cookie-open { z-index: 99999 !important; }
    html.cvx-on .dropdown-menu.show,
    html.cvx-on .modal.show,
    html.cvx-on .offcanvas.show,
    html.cvx-on .swal2-container,
    html.cvx-login-on .spid-idp-button,
    html.cvx-login-on #spid-idp-button-medium-post,
    html.cvx-login-on .dropdown-menu.show,
    html.cvx-login-on .modal.show,
    html.cvx-login-on .ui-dialog { z-index: 99999 !important; }
    @media (max-width: 780px) { html.cvx-on .layout-wrapper { margin-left: 0; padding-bottom: 76px; } }
  ` });
  document.head.append(stilePagina, el('link', { rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap' }));

  const host = el('div', { id: 'cm-host' });
  host.dataset.tema = tema;
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });

  function chiudiTuttiMenu() {
    root.querySelectorAll('.dd-menu').forEach(m => { m.hidden = true; });
  }
  root.addEventListener('click', chiudiTuttiMenu);
  document.addEventListener('click', chiudiTuttiMenu);

  root.append(el('style', { textContent: `
    :host {
      color-scheme: light;
      --bg: #f8fafc;
      --nav-bg: rgba(255, 255, 255, 0.92);
      --carta: #ffffff;
      --carta-2: #f1f5f9;
      --hover: #eef2ff;
      --testo: #09090b;
      --testo-2: #3f3f46;
      --grigio: #71717a;
      --linea: rgba(9, 9, 11, 0.09);
      --indigo: #4f46e5;
      --indigo-2: #6366f1;
      --indigo-soft: rgba(79, 70, 229, 0.10);
      --indigo-ring: rgba(79, 70, 229, 0.24);
      --verde: #10b981;
      --verde-soft: rgba(16, 185, 129, 0.12);
      --verde-bd: rgba(16, 185, 129, 0.28);
      --ambra: #f59e0b;
      --ambra-soft: rgba(245, 158, 11, 0.13);
      --ambra-bd: rgba(245, 158, 11, 0.30);
      --rosso: #f43f5e;
      --rosso-soft: rgba(244, 63, 94, 0.10);
      --rosso-bd: rgba(244, 63, 94, 0.26);
      --ombra-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
      --ombra: 0 4px 16px -4px rgba(0, 0, 0, 0.06);
      --ombra-card: 0 12px 36px -8px rgba(0, 0, 0, 0.12);
      --chk-svg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 8.5 6.5 11.5 12.5 4.5'/%3E%3C/svg%3E");
      --sel-svg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%2371717a' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E");
    }

    @media (prefers-color-scheme: dark) {
      :host(:not([data-tema="light"])) {
        color-scheme: dark;
        --bg: #09090b;
        --nav-bg: rgba(17, 19, 24, 0.90);
        --carta: #111318;
        --carta-2: #181b22;
        --hover: #1e222b;
        --testo: #fafafa;
        --testo-2: #d4d4d8;
        --grigio: #8e929f;
        --linea: rgba(255, 255, 255, 0.08);
        --indigo: #6366f1;
        --indigo-2: #818cf8;
        --indigo-soft: rgba(99, 102, 241, 0.16);
        --indigo-ring: rgba(99, 102, 241, 0.30);
        --verde: #34d399;
        --verde-soft: rgba(16, 185, 129, 0.14);
        --verde-bd: rgba(52, 211, 153, 0.28);
        --ambra: #fbbf24;
        --ambra-soft: rgba(245, 158, 11, 0.14);
        --ambra-bd: rgba(251, 191, 36, 0.28);
        --rosso: #fb7185;
        --rosso-soft: rgba(244, 63, 94, 0.14);
        --rosso-bd: rgba(251, 113, 133, 0.28);
        --ombra-sm: 0 1px 2px rgba(0, 0, 0, 0.35);
        --ombra: 0 6px 20px -4px rgba(0, 0, 0, 0.45);
        --ombra-card: 0 16px 44px -8px rgba(0, 0, 0, 0.72);
      }
    }

    :host([data-tema="dark"]) {
      color-scheme: dark;
      --bg: #09090b;
      --nav-bg: rgba(17, 19, 24, 0.90);
      --carta: #111318;
      --carta-2: #181b22;
      --hover: #1e222b;
      --testo: #fafafa;
      --testo-2: #d4d4d8;
      --grigio: #8e929f;
      --linea: rgba(255, 255, 255, 0.08);
      --indigo: #6366f1;
      --indigo-2: #818cf8;
      --indigo-soft: rgba(99, 102, 241, 0.16);
      --indigo-ring: rgba(99, 102, 241, 0.30);
      --verde: #34d399;
      --verde-soft: rgba(16, 185, 129, 0.14);
      --verde-bd: rgba(52, 211, 153, 0.28);
      --ambra: #fbbf24;
      --ambra-soft: rgba(245, 158, 11, 0.14);
      --ambra-bd: rgba(251, 191, 36, 0.28);
      --rosso: #fb7185;
      --rosso-soft: rgba(244, 63, 94, 0.14);
      --rosso-bd: rgba(251, 113, 133, 0.28);
      --ombra-sm: 0 1px 2px rgba(0, 0, 0, 0.35);
      --ombra: 0 6px 20px -4px rgba(0, 0, 0, 0.45);
      --ombra-card: 0 16px 44px -8px rgba(0, 0, 0, 0.72);
    }

    * { box-sizing: border-box; font-family: "Inter", system-ui, -apple-system, sans-serif; }
    .mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
      outline: none; box-shadow: 0 0 0 3px var(--indigo-ring);
    }

    main::-webkit-scrollbar, nav::-webkit-scrollbar, .strip::-webkit-scrollbar, .login-screen::-webkit-scrollbar, .spid-modal-list::-webkit-scrollbar { width: 6px; height: 6px; }
    main::-webkit-scrollbar-thumb, nav::-webkit-scrollbar-thumb, .strip::-webkit-scrollbar-thumb, .login-screen::-webkit-scrollbar-thumb, .spid-modal-list::-webkit-scrollbar-thumb {
      background: var(--linea); border-radius: 99px;
    }

    /* Dropdown */
    .dd-wrap { position: relative; display: inline-flex; }
    .dd-menu {
      position: absolute; top: calc(100% + 6px); left: 0; z-index: 4000;
      min-width: 190px; max-width: 280px; padding: 6px;
      background: var(--carta); color: var(--testo);
      border: 1px solid var(--linea); border-radius: 12px;
      box-shadow: var(--ombra-card);
      display: flex; flex-direction: column; gap: 2px;
    }
    .dd-menu.right { left: auto; right: 0; }
    .dd-item {
      width: 100%; text-align: left; border: 0; background: transparent;
      color: var(--testo); font-size: 13.5px; font-weight: 500;
      padding: 8px 11px; border-radius: 8px; cursor: pointer;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .dd-item:hover { background: var(--hover); color: var(--indigo-2); }
    .dd-item.attivo { background: var(--indigo-soft); color: var(--indigo-2); font-weight: 700; }

    /* Sidebar ClasseStorta */
    nav {
      position: fixed; z-index: 3000; left: 0; top: 0; bottom: 0; width: 244px;
      background: var(--nav-bg);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border-right: 1px solid var(--linea);
      display: flex; flex-direction: column; gap: 3px;
      padding: 18px 12px 14px;
      overflow-y: auto;
    }
    .brand {
      display: flex; align-items: center; gap: 11px;
      padding: 4px 10px 16px; margin-bottom: 6px;
      border-bottom: 1px solid var(--linea);
    }
    .brand-icon {
      width: 34px; height: 34px; border-radius: 9px; flex: none;
      display: grid; place-items: center; color: #fff;
      background: linear-gradient(135deg, var(--indigo), var(--indigo-2));
      box-shadow: 0 4px 14px -2px var(--indigo-ring);
    }
    .brand-txt { display: flex; flex-direction: column; line-height: 1.15; }
    .brand-txt strong { font-size: 16.5px; font-weight: 800; color: var(--testo); letter-spacing: -0.025em; }
    .brand-txt span { font-size: 11px; font-weight: 600; color: var(--grigio); letter-spacing: 0.02em; }

    nav a, nav button {
      flex: none; display: flex; align-items: center; gap: 11px;
      text-align: left; color: var(--grigio); text-decoration: none;
      padding: 9px 12px; border-radius: 10px;
      font-size: 14px; font-weight: 500;
      background: transparent; border: 0; cursor: pointer; white-space: nowrap;
      transition: background .14s ease, color .14s ease;
    }
    nav a svg, nav button svg { flex: none; opacity: .8; }
    nav a:hover, nav button:hover { background: var(--hover); color: var(--testo); }
    nav a:hover svg, nav button:hover svg { opacity: 1; }
    nav a.qui {
      background: var(--indigo-soft);
      color: var(--indigo-2);
      font-weight: 700;
    }
    nav a.qui svg { opacity: 1; color: var(--indigo-2); }
    .nav-footer {
      margin-top: auto; padding-top: 10px;
      border-top: 1px solid var(--linea);
      display: flex; flex-direction: column; gap: 3px;
    }

    /* Main */
    main {
      position: fixed; z-index: 2500; left: 244px; top: 0; right: 0; bottom: 0;
      overflow-y: auto; background: var(--bg); color: var(--testo);
      padding: 32px 28px 88px;
    }
    nav.sotto, main.sotto, .login-screen.sotto { z-index: 900; }
    .col { max-width: 960px; margin: 0 auto; }

    .barra { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 18px; }
    .azioni { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .ev .azioni { margin-top: 12px; }

    h1 {
      margin: 0; flex: 1;
      font-size: 28px; font-weight: 800; line-height: 1.15;
      letter-spacing: -0.03em; text-transform: capitalize;
    }

    button.b {
      border: 1px solid var(--linea); background: var(--carta); color: var(--testo);
      border-radius: 10px; padding: 8px 14px; font-size: 13.5px; font-weight: 600;
      cursor: pointer; box-shadow: var(--ombra-sm);
      display: inline-flex; align-items: center; gap: 7px;
      transition: background .14s ease, border-color .14s ease, transform .12s ease;
    }
    button.b:hover:not(:disabled) { background: var(--hover); border-color: var(--indigo-ring); }
    button.b.on { background: var(--indigo); border-color: var(--indigo); color: #fff; }
    button.b.on:hover { background: var(--indigo-2); }
    button.b:disabled { opacity: .4; cursor: default; }
    button.b.p {
      padding: 5px 12px; font-size: 12.5px; border-radius: 8px;
      max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .schede {
      display: inline-flex; flex-wrap: wrap; gap: 4px;
      background: var(--carta-2); padding: 4px; border-radius: 11px;
      border: 1px solid var(--linea);
    }
    .schede button.b {
      border: 0; background: transparent; box-shadow: none;
      border-radius: 8px; padding: 6px 13px; color: var(--grigio);
    }
    .schede button.b:hover { background: transparent; color: var(--testo); }
    .schede button.b.on { background: var(--carta); color: var(--testo); box-shadow: var(--ombra-sm); }

    /* Ricerca e filtri */
    .cerca-box { position: relative; width: 100%; margin-top: 12px; }
    .cerca-box svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--grigio); pointer-events: none; }
    input[type=search], input[type=text].cm-in {
      width: 100%; padding: 11px 14px 11px 40px; font-size: 14.5px;
      background: var(--carta); color: var(--testo);
      border: 1px solid var(--linea); border-radius: 11px;
      box-shadow: var(--ombra-sm);
    }
    input[type=text].cm-in { padding-left: 14px; }
    input[type=search]:focus, input[type=text].cm-in:focus { border-color: var(--indigo); }

    .filtri { display: flex; flex-wrap: wrap; gap: 9px; align-items: center; margin-bottom: 16px; }
    .filtri input[type=search] { width: 240px; padding: 8px 12px; font-size: 13.5px; margin-top: 0; }
    select.f, input.f {
      padding: 8px 12px; font-size: 13.5px; font-weight: 500;
      background: var(--carta); color: var(--testo);
      border: 1px solid var(--linea); border-radius: 10px; max-width: 100%;
      cursor: pointer;
    }
    select.f {
      appearance: none; -webkit-appearance: none; padding-right: 32px;
      background-image: var(--sel-svg); background-repeat: no-repeat;
      background-position: right 10px center; background-size: 14px;
    }

    input[type=checkbox] {
      appearance: none; -webkit-appearance: none;
      width: 19px; height: 19px; flex: none;
      border-radius: 6px; border: 1.7px solid var(--grigio);
      background: var(--carta); cursor: pointer;
      display: inline-grid; place-content: center;
    }
    input[type=checkbox]:hover:not(:disabled) { border-color: var(--indigo); }
    input[type=checkbox]:checked {
      background: var(--indigo) var(--chk-svg) center / 12px no-repeat;
      border-color: var(--indigo);
    }
    .chk { display: flex; gap: 8px; align-items: center; font-size: 13.5px; font-weight: 500; color: var(--testo-2); cursor: pointer; }

    /* ================= DASHBOARD ClasseStorta ================= */
    .cm-hero {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
      background: var(--carta); border: 1px solid var(--linea); border-radius: 18px;
      padding: 20px 24px; margin-bottom: 18px; box-shadow: var(--ombra);
    }
    .cm-hero h2 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.025em; }
    .cm-hero p { margin: 4px 0 0; font-size: 13.5px; color: var(--grigio); text-transform: capitalize; }
    .cm-clock {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 16px; border-radius: 12px;
      background: var(--carta-2); border: 1px solid var(--linea);
    }
    .cm-clock svg { color: var(--indigo-2); }
    .cm-clock b { font-size: 20px; font-weight: 700; letter-spacing: 0.02em; }

    .cm-sec-title {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      margin: 22px 0 10px;
    }
    .cm-sec-title h3 {
      margin: 0; font-size: 13px; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.06em; color: var(--grigio);
    }
    .cm-sec-title a { font-size: 13px; font-weight: 600; color: var(--indigo-2); text-decoration: none; }
    .cm-sec-title a:hover { text-decoration: underline; }

    /* Striscia ultimi 5 voti colorata */
    .strip { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 6px; }
    .voto-pill-card {
      flex: 1 0 165px; min-width: 165px; max-width: 220px;
      border-radius: 15px; padding: 14px 16px;
      border: 1px solid var(--linea); background: var(--carta);
      display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
      text-decoration: none; color: var(--testo);
      transition: transform .14s ease;
    }
    .voto-pill-card:hover { transform: translateY(-2px); }
    .voto-pill-card.ok { background: var(--verde-soft); border-color: var(--verde-bd); }
    .voto-pill-card.ok .vp-num { color: var(--verde); }
    .voto-pill-card.warn { background: var(--ambra-soft); border-color: var(--ambra-bd); }
    .voto-pill-card.warn .vp-num { color: var(--ambra); }
    .voto-pill-card.no { background: var(--rosso-soft); border-color: var(--rosso-bd); }
    .voto-pill-card.no .vp-num { color: var(--rosso); }
    .vp-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
    .vp-num { font-size: 26px; font-weight: 800; line-height: 1; }
    .vp-date { font-size: 11.5px; color: var(--grigio); font-weight: 600; }
    .vp-mat {
      font-size: 13.5px; font-weight: 700; text-transform: capitalize;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    /* Striscia scorribile compiti */
    .hw-card {
      flex: 0 0 250px;
      background: var(--carta); border: 1px solid var(--linea); border-radius: 15px;
      padding: 14px 16px; display: flex; flex-direction: column; gap: 8px;
      box-shadow: var(--ombra-sm);
    }
    .hw-card.verifica { border-color: var(--rosso-bd); background: linear-gradient(180deg, var(--rosso-soft), var(--carta) 70%); }
    .hw-card.fatto { opacity: .45; }
    .hw-card p {
      margin: 0; font-size: 13.5px; line-height: 1.45; color: var(--testo-2);
      display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
    }

    /* Grid Dashboard: To-Do List + Widget Registro */
    .cm-dash-grid {
      display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; margin-top: 18px;
    }
    .todo-box {
      background: var(--carta); border: 1px solid var(--linea); border-radius: 16px;
      padding: 18px; box-shadow: var(--ombra);
      display: flex; flex-direction: column; gap: 12px;
    }
    .todo-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .todo-head h2 { margin: 0; font-size: 16px; font-weight: 800; }
    .todo-form { display: flex; gap: 8px; }
    .todo-list { display: flex; flex-direction: column; gap: 6px; max-height: 290px; overflow-y: auto; }
    .todo-item {
      display: flex; align-items: center; gap: 10px;
      padding: 9px 11px; border-radius: 10px;
      background: var(--carta-2); border: 1px solid var(--linea);
    }
    .todo-item span { flex: 1; font-size: 13.5px; line-height: 1.35; word-break: break-word; }
    .todo-item.fatto span { text-decoration: line-through; opacity: .5; }
    .todo-del {
      border: 0; background: transparent; color: var(--grigio); cursor: pointer;
      padding: 4px; border-radius: 6px; display: grid; place-items: center;
    }
    .todo-del:hover { color: var(--rosso); background: var(--rosso-soft); }

    /* Riepilogo & Pannello Recupero */
    .riepilogo { display: grid; grid-template-columns: repeat(auto-fill, minmax(156px, 1fr)); gap: 11px; margin-bottom: 14px; }
    .riepilogo:empty { display: none; }
    .stat {
      background: var(--carta); border: 1px solid var(--linea); border-radius: 14px;
      padding: 13px 15px; box-shadow: var(--ombra-sm);
    }
    .stat span {
      display: block; font-size: 12px; font-weight: 600; color: var(--grigio);
      text-transform: capitalize; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .stat b {
      display: block; margin-top: 4px; font-size: 25px; font-weight: 800;
      font-variant-numeric: tabular-nums; letter-spacing: -0.02em;
    }
    .stat .barra-voto { height: 4px; border-radius: 99px; background: var(--carta-2); margin-top: 9px; overflow: hidden; }
    .stat .barra-voto i { display: block; height: 100%; border-radius: 99px; background: var(--verde); }
    .stat.male b { color: var(--rosso); }
    .stat.male .barra-voto i { background: var(--rosso); }
    .stat.grande {
      background: linear-gradient(135deg, var(--indigo), var(--indigo-2));
      border-color: transparent; color: #fff;
    }
    .stat.grande span { color: rgba(255, 255, 255, 0.85); }
    .stat.grande .barra-voto { background: rgba(255, 255, 255, 0.25); }
    .stat.grande .barra-voto i { background: #fff; }

    .recupero-box {
      background: var(--rosso-soft); border: 1px solid var(--rosso-bd);
      border-radius: 16px; padding: 16px 18px; margin-bottom: 16px;
    }
    .recupero-head {
      display: flex; align-items: center; gap: 9px; margin-bottom: 10px;
      color: var(--rosso); font-size: 14px; font-weight: 800;
    }
    .recupero-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 9px; }
    .recupero-item {
      background: var(--carta); border: 1px solid var(--linea); border-radius: 11px;
      padding: 10px 13px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .recupero-item strong { display: block; font-size: 13.5px; text-transform: capitalize; }
    .recupero-item small { display: block; font-size: 12px; color: var(--grigio); margin-top: 2px; }
    .recupero-badge {
      padding: 4px 9px; border-radius: 8px; font-size: 12px; font-weight: 800;
      background: var(--rosso-soft); color: var(--rosso); white-space: nowrap;
    }

    /* Griglia giorni + schede */
    section { display: grid; grid-template-columns: 74px 1fr; gap: 16px; margin-top: 24px; }
    .data {
      text-align: center; align-self: start; position: sticky; top: -12px;
      padding: 8px 6px; border-radius: 13px;
      background: var(--carta); border: 1px solid var(--linea);
    }
    .data b { display: block; font-size: 26px; font-weight: 800; line-height: 1.05; font-variant-numeric: tabular-nums; }
    .data span { display: block; font-size: 11px; font-weight: 700; color: var(--grigio); text-transform: uppercase; }
    .vicino .data { background: var(--indigo); border-color: var(--indigo); color: #fff; }
    .vicino .data span { color: rgba(255, 255, 255, 0.88); }

    .giorno {
      background: var(--carta); border: 1px solid var(--linea);
      border-radius: 16px; overflow: visible; min-width: 0;
      box-shadow: var(--ombra-sm);
    }
    .ev { display: flex; gap: 14px; padding: 16px 18px; transition: background .14s ease; }
    .ev:first-child { border-radius: 16px 16px 0 0; }
    .ev:last-child { border-radius: 0 0 16px 16px; }
    .ev:only-child { border-radius: 16px; }
    .ev:hover { background: var(--hover); }
    .ev > div { min-width: 0; flex: 1; }
    .ev + .ev { border-top: 1px solid var(--linea); }
    .ev.nuova { box-shadow: inset 4px 0 var(--indigo); }
    .ev.verifica { box-shadow: inset 4px 0 var(--rosso); background: linear-gradient(90deg, var(--rosso-soft), transparent 45%); }
    .ev.fatto > div { opacity: .45; }
    .ev.fatto p { text-decoration: line-through; }

    .voto {
      flex: none !important; width: 50px; height: 50px; border-radius: 13px;
      display: grid; place-items: center; color: #fff; background: var(--grigio);
      font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums;
    }

    .riga { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 13px; color: var(--grigio); }
    .tag {
      font-weight: 700; font-size: 12px; padding: 3px 10px; border-radius: 99px;
      color: var(--testo); background: hsl(var(--h, 230) 78% 56% / .18);
      text-transform: capitalize;
    }
    .cap { text-transform: capitalize; font-weight: 500; }
    .chip {
      font-size: 11.5px; font-weight: 700; padding: 2px 9px; border-radius: 99px;
      background: var(--carta-2); color: var(--testo); border: 1px solid var(--linea);
    }
    .chip.ok { background: var(--verde-soft); color: var(--verde); border-color: transparent; }
    .chip.warn { background: var(--ambra-soft); color: var(--ambra); border-color: transparent; }
    .chip.no { background: var(--rosso-soft); color: var(--rosso); border-color: transparent; }
    .allarme { font-size: 11.5px; font-weight: 700; color: var(--rosso); background: var(--rosso-soft); padding: 2px 9px; border-radius: 99px; }
    .ev p { margin: 8px 0 0; font-size: 15px; line-height: 1.55; color: var(--testo); white-space: pre-line; overflow-wrap: anywhere; }
    .ev p.t { font-weight: 700; font-size: 15.5px; }
    .vuoto { text-align: center; color: var(--grigio); padding: 48px 16px; font-size: 14.5px; white-space: pre-line; }

    /* Calendario Mensile (Agenda) */
    .cal-box {
      background: var(--carta); border: 1px solid var(--linea); border-radius: 18px;
      padding: 18px; margin-top: 16px; box-shadow: var(--ombra);
    }
    .cal-weekdays, .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
    .cal-weekdays { margin-bottom: 8px; text-align: center; font-size: 11.5px; font-weight: 700; color: var(--grigio); text-transform: uppercase; }
    .cal-cell {
      min-height: 68px; border-radius: 12px; padding: 7px;
      border: 1px solid var(--linea); background: var(--carta-2);
      cursor: pointer; text-align: left; color: var(--testo);
      display: flex; flex-direction: column; justify-content: space-between;
      transition: border-color .14s ease, background .14s ease;
    }
    .cal-cell:hover { border-color: var(--indigo); background: var(--hover); }
    .cal-cell.fuori { opacity: .35; }
    .cal-cell.oggi { border-color: var(--indigo); box-shadow: inset 0 0 0 1px var(--indigo); }
    .cal-cell.sel { background: var(--indigo-soft); border-color: var(--indigo); }
    .cal-num { font-size: 13px; font-weight: 700; }
    .cal-dots { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
    .cal-dot { width: 7px; height: 7px; border-radius: 99px; background: var(--indigo-2); }
    .cal-dot.ver { background: var(--rosso); }
    .cal-dot.done { opacity: .35; }

    /* Widget */
    .widget {
      background: var(--carta); border: 1px solid var(--linea);
      border-radius: 16px; overflow: hidden; box-shadow: var(--ombra-sm);
    }
    .widget + .widget { margin-top: 16px; }
    .widget header {
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 14px 18px; border-bottom: 1px solid var(--linea); background: var(--carta-2);
    }
    .widget h2 { margin: 0; font-size: 15.5px; font-weight: 800; text-transform: capitalize; }
    .widget header a { color: var(--indigo-2); font-size: 13px; font-weight: 700; text-decoration: none; }
    .widget .vuoto { padding: 16px 18px; text-align: left; }
    .voce { display: block; padding: 14px 18px; color: var(--testo); text-decoration: none; }
    a.voce:hover { background: var(--hover); }
    .voce + .voce { border-top: 1px solid var(--linea); }
    .voce.verifica { box-shadow: inset 4px 0 var(--rosso); }
    .voce strong { display: block; font-size: 14.5px; font-weight: 700; margin-bottom: 3px; }
    .voce p {
      margin: 6px 0 0; font-size: 14px; line-height: 1.5; color: var(--testo-2);
      white-space: pre-line; overflow-wrap: anywhere;
      display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden;
    }
    .coppia { display: flex; justify-content: space-between; gap: 16px; padding: 9px 0; border-bottom: 1px solid var(--linea); }
    .coppia:last-child { border-bottom: 0; }
    .coppia span { color: var(--grigio); font-size: 13.5px; }
    .coppia b { font-weight: 600; text-align: right; overflow-wrap: anywhere; }
    .voce .azioni, .voce .chk { margin-top: 10px; }

    .pager {
      display: flex; justify-content: center; align-items: center; flex-wrap: wrap;
      gap: 10px; margin-top: 28px; color: var(--grigio); font-size: 13.5px;
    }
    .riapri {
      position: fixed; z-index: 3000; right: 18px; bottom: 18px;
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 18px; border: 0; border-radius: 99px;
      background: linear-gradient(135deg, var(--indigo), var(--indigo-2));
      color: #fff; font-size: 13.5px; font-weight: 700;
      cursor: pointer; box-shadow: var(--ombra-card);
    }
    [hidden] { display: none !important; }

    /* ================= LOGIN ClasseStorta ================= */
    .login-screen {
      position: fixed; z-index: 2800; inset: 0; overflow-y: auto;
      background:
        radial-gradient(850px circle at 20% 0%, var(--indigo-soft), transparent 55%),
        var(--bg);
      color: var(--testo);
      display: flex; flex-direction: column; padding: 20px 24px 32px;
    }
    .login-top {
      max-width: 1040px; width: 100%; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    }
    .login-brand { display: flex; align-items: center; gap: 11px; }
    .login-top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .login-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 26px 0 18px; }
    .login-card {
      width: 100%; max-width: 425px;
      background: var(--carta); border: 1px solid var(--linea); border-radius: 22px;
      padding: 32px 30px 28px; box-shadow: var(--ombra-card);
    }
    .login-head { text-align: center; margin-bottom: 22px; }
    .login-emblem {
      width: 48px; height: 48px; border-radius: 14px; margin: 0 auto 14px;
      display: grid; place-items: center; color: #fff;
      background: linear-gradient(135deg, var(--indigo), var(--indigo-2));
    }
    .login-head h1 { font-size: 25px; text-transform: none; margin-bottom: 6px; }
    .login-head p { margin: 0; font-size: 13.5px; color: var(--grigio); }
    .login-alert {
      margin-bottom: 16px; padding: 11px 14px; border-radius: 11px;
      font-size: 13px; font-weight: 600;
      background: var(--rosso-soft); color: var(--rosso); border: 1px solid var(--rosso-bd);
    }
    .login-alert.ok { background: var(--verde-soft); color: var(--verde); border-color: var(--verde-bd); }
    .login-alert:empty { display: none; }

    .campo { margin-bottom: 15px; }
    .campo-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .campo label { font-size: 13px; font-weight: 600; color: var(--testo-2); }
    .link-btn { background: none; border: 0; padding: 0; font-size: 12.5px; font-weight: 600; color: var(--indigo-2); cursor: pointer; }
    .link-btn:hover { text-decoration: underline; }
    .campo-wrap { position: relative; }
    .campo-wrap > svg { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--grigio); pointer-events: none; }
    .campo input {
      width: 100%; height: 45px; padding: 0 40px; font-size: 14.5px;
      background: var(--carta-2); color: var(--testo);
      border: 1px solid var(--linea); border-radius: 11px;
    }
    .campo input:focus { background: var(--carta); border-color: var(--indigo); }
    .eye-btn {
      position: absolute; right: 7px; top: 50%; transform: translateY(-50%);
      width: 32px; height: 32px; border-radius: 8px; border: 0;
      background: transparent; color: var(--grigio); display: grid; place-items: center; cursor: pointer;
    }
    .eye-btn:hover { background: var(--hover); color: var(--testo); }

    .btn-login {
      width: 100%; height: 46px; margin-top: 6px; border: 0; border-radius: 11px;
      background: linear-gradient(135deg, var(--indigo), var(--indigo-2));
      color: #fff; font-size: 14.5px; font-weight: 700;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
    }
    .sep {
      display: flex; align-items: center; gap: 12px; margin: 20px 0 16px;
      color: var(--grigio); font-size: 12px; font-weight: 600; text-transform: uppercase;
    }
    .sep::before, .sep::after { content: ""; flex: 1; height: 1px; background: var(--linea); }
    .spid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .btn-eid {
      height: 42px; padding: 0 12px; border-radius: 11px;
      border: 1px solid var(--linea); background: var(--carta-2); color: var(--testo);
      font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
    }
    .btn-eid:hover { background: var(--hover); border-color: var(--indigo); }
    .btn-eid img { width: 19px; height: 19px; object-fit: contain; border-radius: 99px; }

    .spid-backdrop {
      position: fixed; inset: 0; z-index: 4500;
      background: rgba(0, 0, 0, 0.65); backdrop-filter: blur(6px);
      display: grid; place-items: center; padding: 16px;
    }
    .spid-modal {
      width: 100%; max-width: 390px; background: var(--carta); color: var(--testo);
      border: 1px solid var(--linea); border-radius: 20px; padding: 20px; box-shadow: var(--ombra-card);
    }
    .spid-modal-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .spid-modal-head h2 { margin: 0; font-size: 17px; font-weight: 800; }

    .spid-modal-list { display: flex; flex-direction: column; gap: 6px; max-height: 360px; overflow-y: auto; }

    /* ---- Export modal (Ctrl+S) ---- */
    .export-overlay {
      position: fixed; inset: 0; z-index: 100000;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      animation: expFade .18s ease;
    }
    @keyframes expFade { from { opacity: 0 } to { opacity: 1 } }
    .export-modal {
      width: min(520px, 100%); max-height: min(88vh, 720px);
      background: var(--carta);
      color: var(--testo);
      border: 1px solid var(--linea);
      border-radius: 18px;
      box-shadow: var(--ombra-card), 0 0 0 1px rgba(255,255,255,0.04);
      display: flex; flex-direction: column; overflow: hidden;
      animation: expUp .22s ease;
    }
    @keyframes expUp { from { transform: translateY(12px); opacity: 0 } to { transform: none; opacity: 1 } }
    .export-head {
      display: flex; align-items: center; gap: 12px;
      padding: 16px 18px 12px;
      border-bottom: 1px solid var(--linea);
      background: var(--carta-2);
    }
    .export-head h2 { margin: 0; font-size: 17px; font-weight: 800; flex: 1; color: var(--testo); }
    .export-head .sub { margin: 2px 0 0; font-size: 12px; color: var(--grigio); font-weight: 500; }
    .export-body { padding: 14px 18px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
    .export-meta {
      display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; color: var(--testo-2);
    }
    .export-meta span {
      background: var(--carta-2);
      border: 1px solid var(--linea);
      border-radius: 999px;
      padding: 4px 10px; font-weight: 600;
      color: var(--testo-2);
    }
    .export-formats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    @media (max-width: 420px) { .export-formats { grid-template-columns: 1fr; } }
    .export-fmt {
      display: flex; flex-direction: column; align-items: flex-start; gap: 4px;
      text-align: left; padding: 12px 14px; border-radius: 12px;
      border: 1px solid var(--linea);
      background: var(--carta-2);
      cursor: pointer;
      transition: border-color .15s, background .15s, transform .12s, box-shadow .15s;
      color: var(--testo); font: inherit;
    }
    .export-fmt:hover, .export-fmt:focus-visible {
      border-color: var(--indigo);
      background: var(--indigo-soft);
      box-shadow: 0 0 0 3px var(--indigo-ring);
      outline: none; transform: translateY(-1px);
    }
    .export-fmt strong {
      font-size: 14px; font-weight: 700;
      display: flex; align-items: center; gap: 8px;
      width: 100%; color: var(--testo);
    }
    .export-fmt small { font-size: 11px; color: var(--grigio); line-height: 1.35; }
    .export-fmt .ext {
      margin-left: auto; font-size: 10px; font-weight: 700; letter-spacing: .04em;
      color: var(--indigo-2);
      background: var(--indigo-soft);
      padding: 2px 7px; border-radius: 6px; text-transform: uppercase;
    }
    .export-hint {
      font-size: 12px; color: var(--grigio); line-height: 1.45;
      padding: 10px 12px; border-radius: 10px;
      background: var(--carta-2);
      border: 1px dashed var(--linea);
    }
    .export-foot {
      display: flex; justify-content: flex-end; gap: 8px;
      padding: 12px 18px;
      border-top: 1px solid var(--linea);
      background: var(--carta-2);
    }
    .export-foot .b {
      background: var(--hover);
      color: var(--testo);
      border: 1px solid var(--linea);
    }
    .export-foot .b:hover { background: var(--indigo-soft); border-color: var(--indigo); }

    .spid-idp-item {
      width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 13px; border-radius: 11px; border: 1px solid var(--linea);
      background: var(--carta-2); color: var(--testo); font-size: 13.5px; font-weight: 600; cursor: pointer;
    }
    .spid-idp-item:hover { border-color: var(--indigo); color: var(--indigo-2); }
    .spid-idp-item img { height: 22px; max-width: 110px; object-fit: contain; }

    .login-note {
      margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--linea);
      display: flex; align-items: flex-start; gap: 8px; font-size: 12px; line-height: 1.45; color: var(--grigio);
    }
    .login-footer { margin-top: 18px; text-align: center; font-size: 12px; color: var(--grigio); display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
    .login-footer a { color: var(--grigio); text-decoration: none; }
    .login-footer a:hover { color: var(--indigo-2); text-decoration: underline; }

    .cookie-pill {
      position: fixed; z-index: 3100; left: 50%; bottom: 18px; transform: translateX(-50%);
      max-width: 700px; width: calc(100% - 28px);
      background: var(--nav-bg); backdrop-filter: blur(18px);
      border: 1px solid var(--linea); border-radius: 14px; padding: 12px 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
      font-size: 13px; color: var(--testo-2); box-shadow: var(--ombra-card);
    }

    @media (max-width: 780px) {
      nav {
        top: auto; right: 0; width: auto; flex-direction: row;
        padding: 8px 10px calc(8px + env(safe-area-inset-bottom));
        border-right: 0; border-top: 1px solid var(--linea); overflow-x: auto;
      }
      .brand { display: none; }
      nav a, nav button { flex-direction: column; gap: 4px; padding: 7px 11px; font-size: 11px; }
      .nav-footer { flex-direction: row; margin: 0; padding-top: 0; border-top: 0; }
      main { left: 0; bottom: 68px; padding: 20px 14px 44px; }
      .cm-dash-grid { grid-template-columns: 1fr; }
      section { grid-template-columns: 1fr; gap: 9px; }
      .data { position: static; display: inline-flex; gap: 8px; align-items: baseline; padding: 5px 12px; justify-self: start; }
      .data b { font-size: 20px; }
      .spid-grid { grid-template-columns: 1fr; }
    }
  ` }));

  // ---------- Tema ----------
  const labelTema = () => tema === 'dark' ? 'Tema: Scuro' : tema === 'light' ? 'Tema: Chiaro' : 'Tema: Auto';
  const pulsantiTema = [];
  function ciclaTema() {
    tema = tema === 'dark' ? 'light' : tema === 'light' ? 'auto' : 'dark';
    salva('tema', tema);
    host.dataset.tema = tema;
    pulsantiTema.forEach(s => { s.textContent = labelTema(); });
  }
  function creaBtnTema(cls = '') {
    const lbl = el('span', { textContent: labelTema() });
    pulsantiTema.push(lbl);
    return el('button', { className: cls, type: 'button', onclick: ciclaTema }, icona('tema', 16), lbl);
  }

  // ---------- Sidebar ----------
  const brand = el('div', { className: 'brand' },
    el('div', { className: 'brand-icon' }, icona('logo', 32)),
    el('div', { className: 'brand-txt' },
      el('strong', { textContent: 'ClasseStorta' }),
      el('span', { textContent: 'per ClasseViva' })
    )
  );
  const nav = el('nav', {}, brand);
  const link = PAGINE.map(([p, n]) => {
    const a = el('a', { href: '/fe/fam/' + p }, icona(p, 18), el('span', { textContent: n }));
    a.dataset.p = p;
    nav.append(a);
    return a;
  });

  nav.append(
    el('div', { className: 'nav-footer' },
      creaBtnTema(''),
      el('button', { type: 'button', onclick: () => cambiaGrafica(false) }, icona('esterno', 17), el('span', { textContent: 'Sito originale' })),
      el('a', { href: '/home/app/default/logout.php' }, icona('esci', 17), el('span', { textContent: 'Esci' }))
    )
  );

  // ---------- Struttura pagine interne ----------
  const titolo = el('h1', { textContent: 'Agenda' });
  const schede = el('div', { className: 'schede' });
  const modiBar = el('div', { className: 'schede' });
  const clicca = sel => document.querySelector(sel)?.click();
  const testata = el('div', { className: 'barra' },
    titolo,
    modiBar,
    el('button', { className: 'b', type: 'button', textContent: '‹ Mese prima', onclick: () => clicca('.fc-prev-button') }),
    el('button', { className: 'b', type: 'button', textContent: 'Mese dopo ›', onclick: () => clicca('.fc-next-button') })
  );
  const ricerca = el('input', { type: 'search', placeholder: 'Cerca materia, argomento, pagina o verifica…' });
  ricerca.oninput = () => { cerca = ricerca.value.toLowerCase(); disegnaAgenda(); };
  const ricercaBox = el('div', { className: 'cerca-box' }, icona('cerca', 17), ricerca);

  [['lista', 'Elenco'], ['calendario', 'Calendario']].forEach(([id, n]) => {
    const b = el('button', { className: 'b', type: 'button', textContent: n });
    b.dataset.m = id;
    b.onclick = () => { modoAgenda = id; salva('modo-agenda', id); disegnaAgenda(); };
    modiBar.append(b);
  });

  [['dafare', 'Da fare'], ['verifiche', 'Verifiche'], ['tutto', 'Tutto il mese']].forEach(([id, n]) => {
    const b = el('button', { className: 'b', type: 'button', textContent: n });
    b.dataset.v = id;
    b.onclick = () => { vista = id; salva('vista', id); disegnaAgenda(); };
    schede.append(b);
  });
  const bloccoAgenda = el('div', {}, testata, schede, ricercaBox);

  const titoloG = el('h1');
  const azioniG = el('div', { className: 'azioni' });
  const tabsBar = el('div', { className: 'schede' });
  const filtriBar = el('div', { className: 'filtri' });
  const riepilogo = el('div', { className: 'riepilogo' });
  const bloccoGen = el('div', {}, el('div', { className: 'barra' }, titoloG, azioniG), tabsBar, filtriBar, riepilogo);

  const lista = el('div');
  const pagerBar = el('div', { className: 'pager' });
  const main = el('main', {}, el('div', { className: 'col' }, bloccoAgenda, bloccoGen, lista, pagerBar));
  const riapri = el('button', { className: 'riapri', type: 'button', onclick: () => cambiaGrafica(true) },
    icona('logo', 17), el('span', { textContent: 'ClasseStorta' }));

  // ---------- Login ----------
  const loginAlert = el('div', { className: 'login-alert', role: 'alert' });
  const langMenu = el('div', { className: 'dd-menu right', hidden: true });
  const btnLingua = el('button', {
    className: 'b', type: 'button',
    onclick: e => {
      e.stopPropagation();
      const origBtn = document.querySelector('#dropdownMenuButton');
      let voci = [...document.querySelectorAll('.nav-lingua .dropdown-menu a, .nav-lingua .dropdown-menu button, .nav-lingua .dropdown-item')];
      if (!voci.length && origBtn) {
        origBtn.click();
        voci = [...document.querySelectorAll('.nav-lingua .dropdown-menu a, .nav-lingua .dropdown-menu button, .nav-lingua .dropdown-item')];
      }
      if (!voci.length) return;
      const aperto = !langMenu.hidden;
      chiudiTuttiMenu();
      const corrente = testoDi(origBtn);
      langMenu.replaceChildren(...voci.map(v => {
        const label = testoDi(v);
        return el('button', {
          className: 'dd-item' + (label === corrente ? ' attivo' : ''),
          type: 'button', textContent: label,
          onclick: ev => { ev.stopPropagation(); langMenu.hidden = true; v.click(); },
        });
      }));
      langMenu.hidden = aperto;
    },
  }, icona('globo', 15), el('span', { textContent: 'Italia - IT' }), icona('giu', 14));
  const langWrap = el('div', { className: 'dd-wrap' }, btnLingua, langMenu);

  const inUser = el('input', { type: 'text', placeholder: 'Codice Personale o Email', autocomplete: 'username', required: true });
  const inPass = el('input', { type: 'password', placeholder: 'Password', autocomplete: 'current-password', required: true });

  let passVisibile = false;
  const eyeIcon = el('span', { style: 'display:grid;place-items:center' }, icona('occhio', 17));
  const btnEye = el('button', {
    className: 'eye-btn', type: 'button', title: 'Mostra/nascondi password',
    onclick: () => {
      passVisibile = !passVisibile;
      inPass.type = passVisibile ? 'text' : 'password';
      eyeIcon.replaceChildren(icona(passVisibile ? 'occhioNo' : 'occhio', 17));
      const origEye = document.querySelector('#togglePassword');
      const origP = document.querySelector('#password');
      if (origP && ((origP.type === 'text') !== passVisibile)) origEye?.click();
    },
  }, eyeIcon);

  const syncInput = (src, sel) => {
    const dest = document.querySelector(sel);
    if (!dest || dest.value === src.value) return;
    impostaValoreNativo(dest, src.value, false);
  };
  inUser.oninput = () => syncInput(inUser, '#login');
  inPass.oninput = () => syncInput(inPass, '#password');

  const formLogin = el('form', {
    onsubmit: e => {
      e.preventDefault();
      syncInput(inUser, '#login');
      syncInput(inPass, '#password');
      const submitOrig = document.querySelector('#fform button[type="submit"], #fform .accedi');
      if (submitOrig) submitOrig.click();
      else document.querySelector('#fform')?.submit();
    },
  },
    el('div', { className: 'campo' },
      el('div', { className: 'campo-head' }, el('label', { textContent: 'Codice Personale / Email' })),
      el('div', { className: 'campo-wrap' }, icona('utente', 17), inUser)
    ),
    el('div', { className: 'campo' },
      el('div', { className: 'campo-head' },
        el('label', { textContent: 'Password' }),
        el('button', { className: 'link-btn', type: 'button', textContent: 'Password dimenticata?', onclick: () => document.querySelector('.btn_like_a')?.click() })
      ),
      el('div', { className: 'campo-wrap' }, icona('lucchetto', 17), inPass, btnEye)
    ),
    el('button', { className: 'btn-login', type: 'submit' }, el('span', { textContent: 'Accedi' }), icona('freccia', 18))
  );

  const spidList = el('div', { className: 'spid-modal-list' });
  const spidBackdrop = el('div', {
    className: 'spid-backdrop', hidden: true,
    onclick: e => { if (e.target === spidBackdrop) spidBackdrop.hidden = true; },
  },
    el('div', { className: 'spid-modal' },
      el('div', { className: 'spid-modal-head' },
        el('h2', { textContent: 'Scegli il tuo provider SPID' }),
        el('button', { className: 'b p', type: 'button', onclick: () => { spidBackdrop.hidden = true; } }, icona('chiudi', 16))
      ),
      spidList
    )
  );

  const btnSpid = el('button', {
    className: 'btn-eid', type: 'button',
    onclick: () => {
      const a = [...document.querySelectorAll('.login-spid-container a.spid_btn')].find(x => /spid/i.test(x.textContent));
      const targetSel = a?.getAttribute('spid-idp-button') || '#spid-idp-button-medium-post';
      const menuOrig = document.querySelector(targetSel);
      const idps = menuOrig ? [...menuOrig.querySelectorAll('li a, li button')] : [];
      if (idps.length) {
        spidList.replaceChildren(...idps.map(item => {
          const imgOrig = item.querySelector('img');
          const label = testoDi(item) || imgOrig?.alt || item.title || 'Provider SPID';
          return el('button', {
            className: 'spid-idp-item', type: 'button',
            onclick: () => { spidBackdrop.hidden = true; item.click(); },
          }, el('span', { textContent: label }), imgOrig && el('img', { src: imgOrig.src, alt: '' }));
        }));
        spidBackdrop.hidden = false;
      } else if (a) a.click();
    },
  }, el('img', { src: '/home/img/spid_btn/spid-ico-circle-bb.svg', alt: '' }), el('span', { textContent: 'Entra con SPID' }));

  const btnCie = el('button', {
    className: 'btn-eid', type: 'button',
    onclick: () => {
      const a = [...document.querySelectorAll('.login-spid-container a.spid_btn')].find(x => /cie/i.test(x.textContent));
      if (a) a.click();
    },
  }, el('img', { src: '/home/img/cie-graphics-master/SVG/Logo_CIE_ID.svg', alt: '' }), el('span', { textContent: 'Entra con CIE' }));

  const bloccoSpid = el('div', {}, el('div', { className: 'sep', textContent: 'oppure' }), el('div', { className: 'spid-grid' }, btnSpid, btnCie));

  const cookieBar = el('div', { className: 'cookie-pill', hidden: true },
    el('span', { textContent: 'Questo sito utilizza cookie tecnici e analitici secondo la policy Spaggiari.' }),
    el('div', { className: 'azioni' },
      el('button', { className: 'b p', type: 'button', textContent: 'Rifiuta', onclick: () => { document.querySelector('#cookieRefuse')?.click(); cookieBar.hidden = true; } }),
      el('button', { className: 'b p', type: 'button', textContent: 'Personalizza', onclick: () => { document.querySelector('#cookieInfo')?.classList.add('cvx-cookie-open'); document.querySelector('#cookiePersonalize')?.click(); cookieBar.hidden = true; } }),
      el('button', { className: 'b p on', type: 'button', textContent: 'Accetta tutti', onclick: () => { document.querySelector('#cookieConfirm')?.click(); cookieBar.hidden = true; } })
    )
  );

  const loginScreen = el('div', { className: 'login-screen', hidden: true },
    el('div', { className: 'login-top' },
      el('div', { className: 'login-brand' },
        el('div', { className: 'brand-icon' }, icona('logo', 18)),
        el('div', { className: 'brand-txt' },
          el('strong', { textContent: 'ClasseStorta' }),
          el('span', { textContent: 'per ClasseViva' })
        )
      ),
      el('div', { className: 'login-top-actions' },
        langWrap,
        creaBtnTema('b'),
        el('button', { className: 'b', type: 'button', onclick: () => cambiaGrafica(false) }, icona('esterno', 15), el('span', { textContent: 'Sito originale' }))
      )
    ),
    el('div', { className: 'login-center' },
      el('div', { className: 'login-card' },
        el('div', { className: 'login-head' },
          el('div', { className: 'login-emblem' }, icona('logo', 24)),
          el('h1', { textContent: 'ClasseStorta' }),
          el('p', { textContent: 'Il registro elettronico, finalmente come dovrebbe essere.' })
        ),
        loginAlert,
        formLogin,
        bloccoSpid,
        el('div', { className: 'login-note' },
          icona('scudo', 16),
          el('span', { textContent: 'Client sovrapposto a ClasseViva: le credenziali vengono inviate direttamente ai server Spaggiari.' })
        )
      ),
      el('div', { className: 'login-footer' },
        el('a', { href: '/CUSTOM/policy/web/privacy.html', target: '_blank', textContent: 'Privacy' }),
        el('a', { href: '/CUSTOM/policy/web/condizioni_generali.html', target: '_blank', textContent: 'Condizioni generali' }),
        el('a', { href: '/CUSTOM/policy/web/cookies.html', target: '_blank', textContent: 'Cookie policy' }),
        el('a', { href: 'https://www.spaggiari.eu/supporto-clienti', target: '_blank', textContent: 'Supporto' })
      )
    ),
    spidBackdrop,
    cookieBar
  );

  root.append(nav, main, loginScreen, riapri);

  function aggiornaLogin() {
    const origUser = document.querySelector('#login');
    const origPass = document.querySelector('#password');
    const origLang = document.querySelector('#dropdownMenuButton');
    const spidBox = document.querySelector('.login-spid-container');
    const cookieOrig = document.querySelector('#cookieInfo');

    if (origLang) {
      const txt = testoDi(origLang);
      if (txt) btnLingua.querySelector('span').textContent = txt;
    }
    langWrap.hidden = !origLang;
    bloccoSpid.hidden = !spidBox || spidBox.style.display === 'none';

    if (origUser && root.activeElement !== inUser && inUser.value !== origUser.value) inUser.value = origUser.value;
    if (origPass && root.activeElement !== inPass && inPass.value !== origPass.value) inPass.value = origPass.value;

    const msgNodi = [...document.querySelectorAll('.credenziali-container .alert, .credenziali-container [class*="error"], .credenziali-container [class*="warning"], .credenziali-container [class*="success"]')]
      .filter(n => !n.closest('.avviso-blocco-login, .form-group-container, .login-spid-container'));
    const msgTesto = msgNodi.map(testoDi).filter(Boolean).join('\n');
    loginAlert.textContent = msgTesto;
    loginAlert.classList.toggle('ok', /inviat|success|cambiat/i.test(msgTesto));

    const cookieVisibile = cookieOrig && cookieOrig.style.display !== 'none' && !cookieOrig.classList.contains('cvx-cookie-open') && testoDi(cookieOrig).length > 0;
    cookieBar.hidden = !cookieVisibile;

    const haCaptcha = !!document.querySelector('#fform .realperson-challenge, #fform input[name*="captcha"]');
    const haProfili = !!document.querySelector('.profile-wrapper')?.children.length;
    const spidEsternoAperto = !!document.querySelector('#spid-idp-button-medium-post[style*="block"], .spid-idp-button[style*="block"]');
    const interazioneOrig = !visibile(origUser) || haCaptcha || haProfili || spidEsternoAperto;
    loginScreen.classList.toggle('sotto', interazioneOrig);
    document.documentElement.classList.toggle('cvx-login-on', attiva && !interazioneOrig);
  }

  // ---------- Sezioni giornaliere ----------
  function sezione(d, box) {
    if (!d) return el('section', {}, el('div', { className: 'data' }, el('b', { textContent: '—' })), box);
    const q = quando(d);
    const vicino = q === 'Oggi' || q === 'Domani';
    const anno = d.slice(0, 4) !== String(new Date().getFullYear()) ? ' ' + d.slice(0, 4) : '';
    return el('section', { className: vicino ? 'vicino' : '' },
      el('div', { className: 'data' },
        el('span', { textContent: vicino ? q : formato(d, { weekday: 'short' }) }),
        el('b', { textContent: formato(d, { day: 'numeric' }) }),
        el('span', { textContent: formato(d, { month: 'short' }) + anno })),
      box);
  }
  function perGiorno(elementi, getData, getCard) {
    let giorno = null, box = null;
    for (const x of elementi) {
      const d = getData(x) || '';
      if (d !== giorno || !box) {
        giorno = d;
        box = el('div', { className: 'giorno' });
        lista.append(sezione(d, box));
      }
      box.append(getCard(x));
    }
  }

  // ---------- Agenda (Elenco + Calendario Mensile stile ClasseStorta) ----------
  function estrai() {
    const out = [];
    document.querySelectorAll('td.fc-daygrid-day[data-date]').forEach(td => {
      td.querySelectorAll('a.fc-event').forEach(a => {
        let testo = a.querySelector('.fc-event-title')?.textContent.trim() || '';
        const tipo = Object.keys(TIPI).find(t => a.classList.contains('evt-' + t)) || 'agnt';
        let materia = '';
        const m = tipo === 'aghw' && testo.match(/^([^:\n]{3,40}):\s*/);
        if (m) { materia = m[1]; testo = testo.slice(m[0].length); }
        out.push({
          data: td.dataset.date, tipo, materia, testo,
          ora: a.querySelector('.fc-event-time')?.textContent || '',
          verifica: VERIFICA.test(testo),
        });
      });
    });
    return out;
  }

  function scheda(e) {
    const chiave = `${e.data}|${e.materia}|${e.testo}`;
    const card = el('div', { className: `ev ${e.tipo}${e.verifica ? ' verifica' : ''}${fatti[chiave] ? ' fatto' : ''}` });
    const spunta = el('input', { type: 'checkbox', checked: !!fatti[chiave], title: 'Segna come fatto' });
    spunta.onchange = () => {
      if (spunta.checked) fatti[chiave] = 1; else delete fatti[chiave];
      salva('fatti', fatti);
      card.classList.toggle('fatto', spunta.checked);
    };
    card.append(spunta, el('div', {},
      riga(etichetta(e.materia || TIPI[e.tipo]),
        e.verifica && el('span', { className: 'allarme', textContent: 'Verifica / Interrogazione' }),
        e.ora && el('span', { textContent: 'ore ' + e.ora })),
      par(e.testo)
    ));
    return card;
  }

  function disegnaCalendarioMensile(scelti) {
    const celle = [...document.querySelectorAll('td.fc-daygrid-day[data-date]')];
    if (!celle.length) return;
    const perData = new Map();
    scelti.forEach(e => {
      const arr = perData.get(e.data) || [];
      arr.push(e);
      perData.set(e.data, arr);
    });

    const oggi = iso(new Date());
    if (!giornoCal || !celle.some(c => c.dataset.date === giornoCal)) {
      giornoCal = celle.some(c => c.dataset.date === oggi) ? oggi : celle[0].dataset.date;
    }

    const box = el('div', { className: 'cal-box' },
      el('div', { className: 'cal-weekdays' },
        ...['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(g => el('span', { textContent: g }))
      )
    );
    const grid = el('div', { className: 'cal-grid' });

    celle.forEach(td => {
      const d = td.dataset.date;
      const evGiorno = perData.get(d) || [];
      const fuori = td.classList.contains('fc-day-other');
      const cella = el('button', {
        type: 'button',
        className: `cal-cell${fuori ? ' fuori' : ''}${d === oggi ? ' oggi' : ''}${d === giornoCal ? ' sel' : ''}`,
        onclick: () => { giornoCal = d; disegnaAgenda(); },
      },
        el('span', { className: 'cal-num mono', textContent: String(+d.slice(8, 10)) }),
        el('div', { className: 'cal-dots' },
          ...evGiorno.slice(0, 6).map(ev => {
            const k = `${ev.data}|${ev.materia}|${ev.testo}`;
            return el('span', { className: `cal-dot${ev.verifica ? ' ver' : ''}${fatti[k] ? ' done' : ''}` });
          })
        )
      );
      grid.append(cella);
    });

    box.append(grid);
    lista.append(box);

    const delGiorno = perData.get(giornoCal) || [];
    if (delGiorno.length) {
      perGiorno(delGiorno, e => e.data, scheda);
    } else {
      lista.append(el('div', { className: 'vuoto', textContent: `Nessun evento in programma per il ${formato(giornoCal, { day: 'numeric', month: 'long' })}.` }));
    }
  }

  function disegnaAgenda() {
    modiBar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === modoAgenda));
    schede.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === vista));
    schede.hidden = modoAgenda === 'calendario';

    const oggi = iso(new Date());
    const scelti = eventi.filter(e =>
      (modoAgenda === 'calendario' || vista === 'tutto' || e.data >= oggi) &&
      (vista !== 'verifiche' || e.verifica) &&
      `${e.materia} ${e.testo} ${e.verifica ? 'verifica' : ''}`.toLowerCase().includes(cerca)
    ).sort((a, b) => a.data.localeCompare(b.data) || b.verifica - a.verifica);

    lista.replaceChildren();
    if (!document.querySelector('td.fc-daygrid-day')) {
      lista.append(el('div', { className: 'vuoto', textContent: 'Carico l’agenda… Se non compare, premi “Sito originale”.' }));
      return;
    }
    if (modoAgenda === 'calendario') {
      disegnaCalendarioMensile(scelti);
      return;
    }
    if (!scelti.length) {
      lista.append(el('div', { className: 'vuoto', textContent: 'Niente da mostrare. Prova “Tutto il mese” o cambia mese.' }));
      return;
    }
    perGiorno(scelti, e => e.data, scheda);
  }

  function aggiornaAgenda() {
    const mese = document.querySelector('.fc-dayGridMonth-button');
    if (mese && !mese.classList.contains('fc-button-active')) mese.click();

    const nuovi = estrai();
    const nomeMese = document.querySelector('.fc-toolbar-title')?.textContent || 'Agenda';
    const nuovaFirma = nomeMese + JSON.stringify(nuovi) + !!document.querySelector('td.fc-daygrid-day') + iso(new Date());
    if (nuovaFirma === firma) return;
    firma = nuovaFirma;
    eventi = nuovi;
    titolo.textContent = nomeMese;
    disegnaAgenda();
  }

  // ---------- Lettura tabelle ----------
  function righeTabella() {
    return [...document.querySelectorAll('.page-content [role=row].table-tbody')].map(riga => {
      const campi = {};
      riga.querySelectorAll(':scope > [role=cell]').forEach(c => {
        const et = c.querySelector(':scope > .d-lg-none')?.textContent.trim();
        const cont = [...c.children].find(x => !x.classList.contains('d-lg-none'));
        if (!et || !cont || et in campi) return;
        campi[et] = { testo: testoDi(cont), el: cont };
      });
      return { riga, campi, nuova: riga.classList.contains('unread') };
    });
  }
  const t = (r, k) => r.campi[k]?.testo || '';

  function disegnaGenerico(righe = righeTabella()) {
    const dataDi = r => ['Data', 'Pubblicazione', 'Scadenza', 'Periodo'].map(k => dmy(t(r, k))).find(Boolean) || '';
    perGiorno(righe.map(r => ({ r, data: dataDi(r) })), x => x.data, x => {
      const voci = Object.entries(x.r.campi).filter(([k, c]) =>
        c.testo && !/^nessun/i.test(c.testo) && !/^(N\.|Azioni|Allegati)$/.test(k));
      const [prima, ...altre] = voci;
      return el('div', { className: 'ev' + (x.r.nuova ? ' nuova' : '') }, el('div', {},
        riga(prima && etichetta(prima[1].testo.split('\n')[0]), x.r.nuova && chip('Nuovo', 'warn')),
        ...altre.map(([k, c]) => par(`${k}: ${c.testo}`)),
        bottoni(x.r.campi.Allegati), bottoni(x.r.campi.Azioni)));
    });
  }

  // ---------- Voti + Pannello Recupero ----------
  function disegnaVoti() {
    const righe = righeTabella();
    if (righe.length && !righe[0].campi.Materia) return disegnaGenerico(righe);
    const voti = righe.map(r => {
      const [materia, peso] = t(r, 'Materia').split('\n');
      const m = r.riga.querySelector('.pg-valutazioni-mark');
      return {
        materia: materia || '',
        peso: parseInt((peso || '').match(/\d+/)?.[0] ?? '100', 10),
        voto: m ? m.textContent.trim() : t(r, 'Voto'),
        colore: m?.style.backgroundColor || '',
        data: dmy(t(r, 'Data')), tipo: t(r, 'Tipologia'), docente: t(r, 'Docente'),
        nota: /^nessuna nota/i.test(t(r, 'Nota')) ? '' : t(r, 'Nota'),
      };
    });
    const per = new Map();
    let S = 0, P = 0;
    voti.forEach(v => {
      const n = votoNum(v.voto);
      if (n === null) return;
      const p = v.peso || 100;
      const a = per.get(v.materia) || { s: 0, p: 0, n: 0 };
      a.s += n * p; a.p += p; a.n += 1; per.set(v.materia, a);
      S += n * p; P += p;
    });

    const insufficienti = [];
    if (P) {
      const mediaGen = S / P;
      riepilogo.append(stat(fmt(mediaGen), 'Media generale', 'grande', mediaGen * 10),
        ...[...per].sort((a, b) => a[0].localeCompare(b[0]))
          .map(([m, a]) => {
            const med = a.s / a.p;
            if (med < 6) {
              // Calcolo voto necessario al prossimo compito (peso standard 100%) per raggiungere 6.0
              const target = Math.max(6, Math.ceil((6 * (a.p + 100) - a.s) / 100 * 2) / 2);
              insufficienti.push({ materia: m, media: med, target });
            }
            return stat(fmt(med), m, med < 6 ? 'male' : '', med * 10);
          }));
    }

    // Pannello Recupero stile ClasseStorta
    if (insufficienti.length) {
      lista.append(el('div', { className: 'recupero-box' },
        el('div', { className: 'recupero-head' },
          icona('target', 18),
          el('span', { textContent: `Pannello Recupero (${insufficienti.length} ${insufficienti.length === 1 ? 'materia sotto il 6' : 'materie sotto il 6'})` })
        ),
        el('div', { className: 'recupero-grid' },
          ...insufficienti.map(x => el('div', { className: 'recupero-item' },
            el('div', {},
              el('strong', { textContent: x.materia.toLowerCase() }),
              el('small', { textContent: `Media attuale: ${fmt(x.media)}` })
            ),
            el('span', {
              className: 'recupero-badge mono',
              textContent: x.target <= 10 ? `Serve ${fmt(x.target)}` : 'Più verifiche',
            })
          ))
        )
      ));
    }

    perGiorno(voti, v => v.data, v => {
      const segno = el('div', { className: 'voto mono', textContent: v.voto, title: 'Voto ' + v.voto });
      if (v.colore) segno.style.background = v.colore;
      return el('div', { className: 'ev' }, segno, el('div', {},
        riga(etichetta(v.materia),
          v.tipo && v.tipo !== 'Unico' && el('span', { textContent: v.tipo }),
          v.peso !== 100 && el('span', { textContent: `peso ${v.peso}%` }),
          nome(v.docente)),
        par(v.nota)));
    });
  }

  // ---------- Lezioni (con docenti raggruppati come co-autori) ----------
  function disegnaLezioni() {
    const righe = righeTabella();
    if (righe.length && !righe[0].campi.Argomento) return disegnaGenerico(righe);
    const mappa = new Map();
    righe.forEach(r => {
      const data = dmy(t(r, 'Data'));
      const materia = t(r, 'Materia');
      const docente = t(r, 'Docente');
      const arg = t(r, 'Argomento');
      const k = [data, materia, arg].join('|');
      const e = mappa.get(k);
      if (e) {
        e.n++;
        if (docente) e.docenti.add(docente);
      } else {
        mappa.set(k, { r, data, materia, docenti: new Set(docente ? [docente] : []), arg, n: 1 });
      }
    });
    perGiorno([...mappa.values()], x => x.data, x => {
      const listaDoc = [...x.docenti];
      return el('div', { className: 'ev' }, el('div', {},
        riga(
          etichetta(x.materia),
          listaDoc.length > 1 && chip('Co-docenza', 'ok'),
          nome(listaDoc.join(' · ')),
          x.n > 1 && el('span', { textContent: x.n + ' ore' })
        ),
        par(/^nessun argomento/i.test(x.arg) ? '' : x.arg),
        bottoni(x.r.campi.Allegati)
      ));
    });
  }

  // ---------- Compiti / Materiali ----------
  function disegnaDidattica() {
    const righe = righeTabella();
    if (!righe.length || !righe[0].campi.Compiti) return disegnaGenerico(righe);
    const items = righe.map(r => {
      const [giorno, ora] = t(r, 'Scadenza').split('\n');
      return { r, data: dataFlessibile(giorno), ora: ora || '' };
    });
    perGiorno(items, x => x.data, x => {
      const r = x.r, testo = t(r, 'Compiti');
      const orig = r.riga.querySelector('.button-marked-done input');
      const chiave = `did|${x.data}|${t(r, 'Materia')}|${testo}`;
      const stato = orig ? orig.checked : !!fatti[chiave];
      const card = el('div', { className: 'ev' + (r.nuova ? ' nuova' : '') + (VERIFICA.test(testo) ? ' verifica' : '') + (stato ? ' fatto' : '') });
      const spunta = el('input', { type: 'checkbox', checked: stato, title: 'Segna come fatto' });
      spunta.onchange = () => {
        card.classList.toggle('fatto', spunta.checked);
        if (orig) { if (orig.checked !== spunta.checked) orig.closest('button')?.click(); }
        else { if (spunta.checked) fatti[chiave] = 1; else delete fatti[chiave]; salva('fatti', fatti); }
      };
      card.append(spunta, el('div', {},
        riga(etichetta(t(r, 'Materia')),
          r.riga.classList.contains('expired') && chip('Scaduto', 'no'),
          x.ora && el('span', { textContent: 'entro le ' + x.ora }),
          nome(t(r, 'Docente'))),
        par(testo),
        bottoni(r.campi.Allegati), bottoni(r.campi.Azioni)));
      return card;
    });
  }

  // ---------- Bacheca ----------
  function disegnaBacheca() {
    const righe = righeTabella();
    if (!righe.length || !righe[0].campi.Titolo) return disegnaGenerico(righe);
    const items = righe.map(r => {
      const [titolo, ...resto] = t(r, 'Titolo').split('\n');
      return { r, titolo, resto: resto.join(' '), data: dmy(t(r, 'Pubblicazione')), scad: dmy(t(r, 'Scadenza')) };
    });
    perGiorno(items, x => x.data, x => el('div', { className: 'ev' + (x.r.nuova ? ' nuova' : '') }, el('div', {},
      riga(etichetta(t(x.r, 'Tipologia')),
        x.r.nuova ? chip('Da leggere', 'warn') : chip('Letta', 'ok'),
        x.resto && el('span', { textContent: x.resto }),
        x.scad && el('span', { textContent: 'fino al ' + formato(x.scad, { day: 'numeric', month: 'short', year: 'numeric' }) })),
      par(x.titolo, 't'),
      bottoni(x.r.campi.Azioni, 'Leggi'))));
  }

  // ---------- Assenze ----------
  function disegnaAssenze() {
    const righe = righeTabella();
    if (!righe.length || !righe[0].campi.Evento) return disegnaGenerico(righe);
    const items = righe.map(r => ({
      r, evento: t(r, 'Evento').split('\n').pop(), stato: t(r, 'Stato'),
      data: dmy(t(r, 'Periodo') || t(r, 'Data/Periodo')), desc: t(r, 'Descrizione'),
    }));
    const conta = {};
    items.forEach(x => { conta[x.evento] = (conta[x.evento] || 0) + 1; });
    Object.entries(conta).forEach(([k, n]) => riepilogo.append(stat(String(n), k)));
    const dg = items.filter(x => /da giustificare/i.test(x.stato)).length;
    if (dg) riepilogo.append(stat(String(dg), 'Da giustificare', 'male'));
    const tipoChip = s => /^giustificat/i.test(s) ? 'ok' : /approvazione/i.test(s) ? 'warn' : 'no';
    perGiorno(items, x => x.data, x => el('div', { className: 'ev' }, el('div', {},
      riga(etichetta(x.evento), chip(x.stato, tipoChip(x.stato))),
      par(x.desc),
      bottoni(x.r.campi.Azioni))));
  }

  // ---------- Note ----------
  function disegnaNote() {
    const righe = righeTabella();
    if (!righe.length || !righe[0].campi.Autore) return disegnaGenerico(righe);
    perGiorno(righe.map(r => ({ r, data: dmy(t(r, 'Data')) })), x => x.data, x => {
      const stato = t(x.r, 'Stato');
      return el('div', { className: 'ev' + (/leggere/i.test(stato) ? ' nuova' : '') }, el('div', {},
        riga(etichetta(t(x.r, 'Tipologia')), chip(stato, /leggere/i.test(stato) ? 'warn' : 'ok'), nome(t(x.r, 'Autore'))),
        bottoni(x.r.campi.Nota) || par(t(x.r, 'Nota'))));
    });
  }

  // ---------- Widget & Dashboard ClasseStorta ----------
  function scadutoDM(testo) {
    const m = testo.match(/Scadenza:\s*(\d{1,2})\/(\d{1,2})/);
    if (!m) return false;
    const oggi = new Date(); oggi.setHours(0, 0, 0, 0);
    const anno0 = oggi.getMonth() >= 8 ? oggi.getFullYear() : oggi.getFullYear() - 1;
    const mese = +m[2];
    return new Date(mese >= 9 ? anno0 : anno0 + 1, mese - 1, +m[1]) < oggi;
  }

  function corpoLinee(testo) {
    const box = el('div');
    const linee = testo.split('\n').map(s => s.trim()).filter(Boolean);
    if (!linee.length) return box;
    box.append(el('strong', { textContent: linee[0] }));
    let brevi = [];
    const chiudi = () => { if (brevi.length) { box.append(riga(el('span', { textContent: brevi.join(' · ') }))); brevi = []; } };
    for (const l of linee.slice(1)) {
      if (l.length <= 24) brevi.push(l); else { chiudi(); box.append(el('p', { textContent: l })); }
    }
    chiudi();
    return box;
  }

  function creaWidgetCard(w, limite = Infinity) {
    const corpo = w.querySelector('[class*="__body"]') || w;
    const tutti = w.querySelector('[class*="__view-all"]');
    const box = el('div', { className: 'widget' }, el('header', {},
      el('h2', { textContent: testoDi(w.querySelector('.section-title')) }),
      tutti && el('a', { href: tutti.getAttribute('href') || '#', textContent: 'Vedi tutti' })));

    let voci;
    const evCal = [...corpo.querySelectorAll('.fc-event')];
    if (evCal.length) {
      voci = evCal.map(e => ({ testo: testoDi(e.querySelector('.fc-event-title')), meta: testoDi(e.querySelector('.fc-event-time')), href: '' }));
    } else {
      const nodi = [...corpo.querySelectorAll('.lesson-item, .absence-item, .homework-item, .doc-card, .p-3')];
      voci = nodi.filter(n => !nodi.some(m => m !== n && m.contains(n)))
        .map(n => ({
          testo: testoDi(n), meta: '',
          href: n.closest('a')?.getAttribute('href') || n.querySelector('a')?.getAttribute('href') || '',
          scaduto: n.matches('.homework-item') && scadutoDM(testoDi(n)),
        }))
        .filter(v => v.testo && !v.scaduto);
    }
    voci.slice(0, limite).forEach(v => {
      const nodo = el(v.href ? 'a' : 'div', { className: 'voce' + (VERIFICA.test(v.testo) ? ' verifica' : '') });
      if (v.href) nodo.href = v.href;
      if (v.meta) nodo.append(riga(el('span', { textContent: v.meta })));
      nodo.append(corpoLinee(v.testo));
      box.append(nodo);
    });
    if (voci.length > limite) box.append(el('div', { className: 'vuoto', textContent: `… e altri ${voci.length - limite}. Usa “Vedi tutti”.` }));
    if (!voci.length) box.append(el('div', { className: 'vuoto', textContent: testoDi(corpo.querySelector('.empty-state')) || 'Niente da mostrare.' }));
    return box;
  }

  function disegnaWidgets(selettore, limite = Infinity) {
    document.querySelectorAll(selettore).forEach(w => lista.append(creaWidgetCard(w, limite)));
  }

  let clockTimer = null;
  function disegnaDashboard() {
    // 1. Hero con orologio live
    const clockTxt = el('b', { className: 'mono', textContent: new Date().toLocaleTimeString('it-IT') });
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(() => {
      if (!clockTxt.isConnected) { clearInterval(clockTimer); return; }
      clockTxt.textContent = new Date().toLocaleTimeString('it-IT');
    }, 1000);

    const oggiLabel = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    lista.append(el('div', { className: 'cm-hero' },
      el('div', {},
        el('h2', { textContent: 'Bentornato su ClasseStorta' }),
        el('p', { textContent: oggiLabel })
      ),
      el('div', { className: 'cm-clock' }, icona('orologio', 18), clockTxt)
    ));

    // 2. Estrai ultimi 5 voti dai widget dashboard per la striscia colorata
    const widgets = [...document.querySelectorAll('.dashboard-widget')];
    const wVoti = widgets.find(w => /vot|valutazion/i.test(testoDi(w.querySelector('.section-title'))));
    const ultimiVoti = [];
    if (wVoti) {
      const items = [...wVoti.querySelectorAll('.p-3, [class*="grade"], [class*="mark"], li, a')]
        .filter(n => !n.querySelector('.p-3'));
      const visti = new Set();
      items.forEach(n => {
        const txt = testoDi(n);
        if (!txt || visti.has(txt)) return;
        const linee = txt.split('\n').map(s => s.trim()).filter(Boolean);
        const votoStr = linee.find(l => /^(\d+(?:[.,]\d+)?)\s*([½+\-–−])?$/.test(l));
        if (!votoStr) return;
        visti.add(txt);
        const materia = linee.find(l => l !== votoStr && !/^\d{2}\/\d{2}/.test(l) && l.length > 2) || 'Valutazione';
        const data = linee.find(l => /\d{2}\/\d{2}/.test(l)) || '';
        ultimiVoti.push({ voto: votoStr, num: votoNum(votoStr), materia, data });
      });
    }

    if (ultimiVoti.length) {
      lista.append(
        el('div', { className: 'cm-sec-title' },
          el('h3', { textContent: 'Ultimi voti' }),
          el('a', { href: '/fe/fam/valutazioni', textContent: 'Tutti i voti →' })
        ),
        el('div', { className: 'strip' },
          ...ultimiVoti.slice(0, 5).map(v => el('a', {
            href: '/fe/fam/valutazioni',
            className: 'voto-pill-card ' + fasciaVoto(v.num),
          },
            el('div', { className: 'vp-top' },
              el('span', { className: 'vp-num mono', textContent: v.voto }),
              el('span', { className: 'vp-date', textContent: v.data })
            ),
            el('span', { className: 'vp-mat', textContent: v.materia.toLowerCase() })
          ))
        )
      );
    }

    // 3. Striscia scorribile compiti da oggi in poi
    const wCompiti = widgets.find(w => /compit|agenda/i.test(testoDi(w.querySelector('.section-title'))));
    const compitiDash = [];
    if (wCompiti) {
      const nodi = [...wCompiti.querySelectorAll('.homework-item, .fc-event, .p-3')];
      nodi.filter(n => !nodi.some(m => m !== n && m.contains(n))).forEach(n => {
        const txt = testoDi(n);
        if (!txt || scadutoDM(txt)) return;
        const linee = txt.split('\n').map(s => s.trim()).filter(Boolean);
        const titoloC = linee[0] || 'Compito';
        const corpoC = linee.slice(1).join(' · ');
        compitiDash.push({ titolo: titoloC, corpo: corpoC, verifica: VERIFICA.test(txt), key: `dash|${txt}` });
      });
    }

    if (compitiDash.length) {
      lista.append(
        el('div', { className: 'cm-sec-title' },
          el('h3', { textContent: 'Compiti da oggi in poi' }),
          el('a', { href: '/fe/fam/agenda', textContent: 'Apri agenda →' })
        ),
        el('div', { className: 'strip' },
          ...compitiDash.slice(0, 10).map(c => {
            const card = el('div', { className: `hw-card${c.verifica ? ' verifica' : ''}${fatti[c.key] ? ' fatto' : ''}` });
            const cb = el('input', {
              type: 'checkbox', checked: !!fatti[c.key], title: 'Segna come fatto',
              onchange: () => {
                if (cb.checked) fatti[c.key] = 1; else delete fatti[c.key];
                salva('fatti', fatti);
                card.classList.toggle('fatto', cb.checked);
              },
            });
            card.append(
              riga(cb, etichetta(c.titolo), c.verifica && chip('Verifica', 'no')),
              par(c.corpo || c.titolo)
            );
            return card;
          })
        )
      );
    }

    // 4. Griglia principale: To-Do List ClasseStorta + Altri widget ClasseViva
    const todoListEl = el('div', { className: 'todo-list' });
    const todoInput = el('input', { type: 'text', className: 'cm-in', placeholder: 'Nuova attività (es. Ripassare storia)…' });

    function renderTodos() {
      todoListEl.replaceChildren();
      if (!todos.length) {
        todoListEl.append(el('div', { className: 'vuoto', style: 'padding:20px 8px', textContent: 'Nessuna attività in lista.' }));
        return;
      }
      todos.forEach(item => {
        const row = el('div', { className: 'todo-item' + (item.fatto ? ' fatto' : '') });
        const cb = el('input', {
          type: 'checkbox', checked: !!item.fatto,
          onchange: () => {
            item.fatto = cb.checked;
            salva('todos', todos);
            row.classList.toggle('fatto', item.fatto);
          },
        });
        const del = el('button', {
          className: 'todo-del', type: 'button', title: 'Elimina',
          onclick: () => {
            todos = todos.filter(x => x.id !== item.id);
            salva('todos', todos);
            renderTodos();
          },
        }, icona('cestino', 15));
        row.append(cb, el('span', { textContent: item.testo }), del);
        todoListEl.append(row);
      });
    }

    const todoForm = el('form', {
      className: 'todo-form',
      onsubmit: e => {
        e.preventDefault();
        const val = todoInput.value.trim();
        if (!val) return;
        todos.unshift({ id: Date.now(), testo: val, fatto: false });
        salva('todos', todos);
        todoInput.value = '';
        renderTodos();
      },
    },
      todoInput,
      el('button', { className: 'b on', type: 'submit', title: 'Aggiungi' }, icona('piu', 16), el('span', { textContent: 'Aggiungi' }))
    );

    const todoBox = el('div', { className: 'todo-box' },
      el('div', { className: 'todo-head' },
        el('h2', { textContent: 'To-Do List' }),
        el('button', {
          className: 'b p', type: 'button', textContent: 'Pulisci completati',
          onclick: () => {
            todos = todos.filter(x => !x.fatto);
            salva('todos', todos);
            renderTodos();
          },
        })
      ),
      todoForm,
      todoListEl
    );
    renderTodos();

    const altriWidgetBox = el('div');
    widgets.filter(w => w !== wVoti && w !== wCompiti).forEach(w => altriWidgetBox.append(creaWidgetCard(w, 5)));
    if (!altriWidgetBox.children.length) {
      widgets.forEach(w => altriWidgetBox.append(creaWidgetCard(w, 5)));
    }

    lista.append(el('div', { className: 'cm-dash-grid' }, todoBox, altriWidgetBox));
  }

  // ---------- Profilo ----------
  function disegnaProfilo() {
    const conti = [...document.querySelectorAll('.pg-profile .account-item')];
    if (conti.length) {
      const box = el('div', { className: 'widget' }, el('header', {}, el('h2', { textContent: 'Account collegati' })));
      conti.forEach(c => {
        const scelto = c.classList.contains('border-success');
        const b = [...c.querySelectorAll('button')].find(x => /^seleziona$/i.test(x.textContent.trim()));
        const info = [...c.querySelectorAll('.text-muted')].map(testoDi).filter(Boolean).join(' · ');
        box.append(el('div', { className: 'voce' },
          el('strong', { textContent: testoDi(c.querySelector('.fw-bold')) }),
          riga(el('span', { textContent: info })),
          scelto ? chip('Selezionato', 'ok') : b && el('button', { className: 'b p', type: 'button', textContent: 'Seleziona', onclick: () => b.click() })));
      });
      lista.append(box);
    }
    document.querySelectorAll('.pg-profile .col-xl-9 .card').forEach(c => {
      const h = testoDi(c.querySelector('h5, h3'));
      const box = el('div', { className: 'widget' }, el('header', {}, el('h2', { textContent: h })));
      const corpo = el('div', { className: 'voce' });
      const campi = [...c.querySelectorAll('.form-read-only')];
      const bott = [...c.querySelectorAll('button.btn')];
      if (campi.length) {
        campi.forEach(f => corpo.append(el('div', { className: 'coppia' },
          el('span', { textContent: testoDi(f.previousElementSibling) }), el('b', { textContent: testoDi(f) }))));
      } else {
        const nomiBott = bott.map(b => b.textContent.trim());
        testoDi(c).split('\n').map(s => s.trim())
          .filter(s => s.length > 3 && s !== h && !nomiBott.includes(s))
          .forEach(s => corpo.append(par(s)));
      }
      c.querySelectorAll('input[type=checkbox]').forEach(i => {
        const lab = testoDi(document.querySelector(`label[for="${i.id}"]`)) || 'Opzione';
        const cb = el('input', { type: 'checkbox', checked: i.checked, disabled: !!i.disabled, onchange: () => i.click() });
        corpo.append(el('label', { className: 'chk' }, cb, lab));
      });
      if (bott.length) corpo.append(el('div', { className: 'azioni' },
        ...bott.map(b => el('button', { className: 'b p', type: 'button', textContent: b.textContent.trim(), disabled: !!b.disabled, onclick: () => b.click() }))));
      box.append(corpo);
      lista.append(box);
    });
  }

  // ---------- Routing ----------
  const RENDER = {
    agenda: {},
    valutazioni: { disegna: disegnaVoti },
    oas: {
      disegna: () => disegnaWidgets('.oas-widget'),
      titolo: () => testoDi(document.querySelector('.oas-date-nav__current')) || 'Oggi a scuola',
      azioni: () => [
        ['‹ Giorno prima', () => clicca('.oas-date-nav button:first-child')],
        ['Giorno dopo ›', () => clicca('.oas-date-nav button:last-child')],
        ['Oggi', () => clicca('.ph__actions .btn-primary')],
      ],
    },
    lezioni: { disegna: disegnaLezioni },
    didattica: { disegna: disegnaDidattica },
    old_bacheca: { disegna: disegnaBacheca },
    bacheca_ministeriale: { disegna: () => disegnaGenerico() },
    assenze: { disegna: disegnaAssenze },
    note_disciplinari: { disegna: disegnaNote },
    dashboard: { disegna: disegnaDashboard },
    profile: {
      disegna: disegnaProfilo,
      attiva: () => {
        const tab = [...document.querySelectorAll('.ph__actions .tabs__nav-item')];
        return !tab.length || tab[0].classList.contains('active');
      },
    },
  };

  // ---------- Filtri, Tab, Paginazione ----------
  function firmaControlliFiltro() {
    const ph = document.querySelector('.ph__filters');
    if (!ph) return 'none';
    return [...ph.querySelectorAll('select, input, .dropdown-toggle')].map(o => {
      if (o.tagName === 'SELECT') {
        return 'S:' + [...o.options].map(op => `${op.value}=${op.textContent.trim()}${op.disabled ? '!' : ''}`).join(',');
      }
      return `${o.tagName}:${o.type || ''}:${o.id || ''}`;
    }).join('|');
  }

  function costruisciFiltri() {
    filtri = [];
    filtriBar.replaceChildren();
    const ph = document.querySelector('.ph__filters');
    if (!ph) { filtriBar.hidden = true; return; }
    let nDate = 0;

    ph.querySelectorAll('select, input, .dropdown').forEach(o => {
      if (o.classList.contains('dropdown')) {
        const toggle = o.querySelector('.dropdown-toggle, [data-toggle="dropdown"]');
        const voci = [...o.querySelectorAll('.dropdown-menu a, .dropdown-menu button, .dropdown-item')].filter(v => testoDi(v));
        if (!toggle || !voci.length) return;
        const box = el('div', { className: 'dd-wrap' });
        const lbl = el('span', { textContent: testoDi(toggle) || 'Opzioni' });
        const menu = el('div', { className: 'dd-menu', hidden: true },
          ...voci.map(v => el('button', {
            className: 'dd-item', type: 'button', textContent: testoDi(v),
            onclick: e => { e.stopPropagation(); menu.hidden = true; v.click(); },
          }))
        );
        const btn = el('button', {
          className: 'b', type: 'button',
          onclick: e => { e.stopPropagation(); const aperto = !menu.hidden; chiudiTuttiMenu(); menu.hidden = aperto; },
        }, lbl, icona('giu', 14));
        filtri.push({ n: btn, sync: () => { lbl.textContent = testoDi(toggle) || 'Opzioni'; } });
        box.append(btn, menu);
        filtriBar.append(box);
      } else if (o.type === 'checkbox') {
        const lab = testoDi(o.id && document.querySelector(`label[for="${o.id}"]`)) || testoDi(o.closest('label')) || 'Opzione';
        const n = el('input', { type: 'checkbox', checked: o.checked, disabled: !!o.disabled, onchange: () => o.click() });
        filtri.push({ n, sync: () => { n.checked = o.checked; n.disabled = !!o.disabled; } });
        filtriBar.append(el('label', { className: 'chk' }, n, lab));
      } else if (o.tagName === 'SELECT') {
        const label = (o.id && testoDi(document.querySelector(`label[for="${o.id}"]`))) || o.getAttribute('aria-label') || o.title || 'Filtro';
        const n = el('select', { className: 'f', title: label, disabled: !!o.disabled });
        n.setAttribute('aria-label', label);
        [...o.options].forEach((op, i) => n.append(el('option', { value: String(i), textContent: op.textContent.trim(), disabled: !!op.disabled })));
        n.value = String(o.selectedIndex);
        n.onchange = () => {
          const idx = +n.value;
          o.selectedIndex = idx;
          impostaValoreNativo(o, o.options[idx]?.value ?? '', true);
        };
        filtri.push({
          n,
          sync: () => { n.disabled = !!o.disabled; if (n.value !== String(o.selectedIndex)) n.value = String(o.selectedIndex); },
        });
        filtriBar.append(n);
      } else if (o.type === 'date') {
        const title = nDate++ === 0 ? 'Dal' : 'Al';
        const n = el('input', { className: 'f', type: 'date', title, disabled: !!o.disabled });
        n.value = o.value;
        n.onchange = () => impostaValoreNativo(o, n.value, false);
        filtri.push({ n, sync: () => { n.value = o.value; n.disabled = !!o.disabled; } });
        filtriBar.append(n);
      } else if (o.type === 'text' || o.type === 'search') {
        const n = el('input', { type: 'search', placeholder: o.placeholder || 'Cerca…', disabled: !!o.disabled });
        n.value = o.value;
        n.oninput = () => impostaValoreNativo(o, n.value, false);
        filtri.push({ n, sync: () => { n.value = o.value; n.disabled = !!o.disabled; } });
        filtriBar.append(n);
      }
    });

    const agg = ph.querySelector('.clear-all');
    if (agg) filtriBar.append(el('button', { className: 'b', type: 'button', textContent: 'Aggiorna', onclick: () => agg.click() }));
    filtriBar.hidden = !filtriBar.children.length;
  }
  const sincronizza = () => filtri.forEach(f => { if (root.activeElement !== f.n) f.sync(); });

  function disegnaTabs() {
    const tabs = [...document.querySelectorAll('.ph__actions .tabs__nav .tabs__nav-item')];
    tabsBar.replaceChildren(...tabs.map(x => el('button', {
      className: 'b' + (x.classList.contains('active') ? ' on' : ''),
      type: 'button', textContent: x.textContent.trim(), onclick: () => x.click(),
    })));
    tabsBar.hidden = !tabs.length;
  }

  function disegnaPager() {
    pagerBar.replaceChildren();
    const pg = document.querySelector('.app-pagination');
    if (!pg) return;
    const att = pg.querySelector('.page-item.active .page-link');
    const tot = att?.getAttribute('aria-setsize');
    const prec = pg.querySelector('button[aria-label="Vai alla pagina precedente"], .page-item:first-child button, .page-item:first-child a');
    const succ = pg.querySelector('button[aria-label="Vai alla pagina successiva"], .page-item:last-child button, .page-item:last-child a');
    const totale = testoDi(pg.querySelector('.pagination-summary')).replace(/^Totale:\s*/, '');
    const precDis = !prec || !!prec.disabled || !!prec.closest('.disabled');
    const succDis = !succ || !!succ.disabled || !!succ.closest('.disabled');

    const selOrig = pg.querySelector('.items-per-page-select');
    let selClonato = null;
    if (selOrig && selOrig.options.length > 1) {
      selClonato = el('select', { className: 'f', title: 'Elementi per pagina' },
        ...[...selOrig.options].map((op, i) => el('option', { value: String(i), textContent: op.textContent.trim() + ' / pag.' }))
      );
      selClonato.value = String(selOrig.selectedIndex);
      selClonato.onchange = () => {
        const idx = +selClonato.value;
        selOrig.selectedIndex = idx;
        impostaValoreNativo(selOrig, selOrig.options[idx]?.value ?? '', true);
      };
    }

    if (precDis && succDis && !selClonato) {
      if (totale) pagerBar.append(el('span', { textContent: totale }));
      return;
    }
    const vai = b => () => { b?.click(); main.scrollTop = 0; };
    pagerBar.append(
      el('button', { className: 'b', type: 'button', textContent: '‹ Precedenti', disabled: precDis, onclick: vai(prec) }),
      el('span', { textContent: `Pagina ${att?.textContent.trim() || '?'} di ${tot || '?'} · ${totale}` }),
      el('button', { className: 'b', type: 'button', textContent: 'Successivi ›', disabled: succDis, onclick: vai(succ) }),
      selClonato
    );
  }

  function aggiornaPagina(rend, pagina) {
    const sel = document.querySelector('.app-pagination .items-per-page-select');
    if (sel && !ppFatto.has(pagina)) {
      ppFatto.add(pagina);
      if (sel.selectedIndex !== sel.options.length - 1) {
        sel.selectedIndex = sel.options.length - 1;
        impostaValoreNativo(sel, sel.options[sel.selectedIndex]?.value ?? '', true);
      }
    }

    const chiave = pagina + ':' + firmaControlliFiltro();
    if (chiave !== chiaveFiltri) { chiaveFiltri = chiave; costruisciFiltri(); }
    sincronizza();

    const stati = [...document.querySelectorAll('.ph__filters select, .ph__filters input, .button-marked-done input')]
      .map(i => i.type === 'checkbox' ? +i.checked : i.value).join(',');
    const tabAttiva = [...document.querySelectorAll('.ph__actions .tabs__nav-item')]
      .map(x => x.textContent.trim() + (x.classList.contains('active') ? '*' : '')).join('|');
    const nuovaFirma = [pagina, document.querySelector('.page-content')?.textContent, stati, tabAttiva,
      document.querySelector('.oas-date-nav__current')?.textContent, iso(new Date())].join('¦');
    if (nuovaFirma === firma) return;
    firma = nuovaFirma;

    titoloG.textContent = rend.titolo?.() || document.querySelector('.ph h1')?.textContent.trim() || '';
    azioniG.replaceChildren(...(rend.azioni?.() || []).map(([n, f]) => el('button', { className: 'b', type: 'button', textContent: n, onclick: f })));
    disegnaTabs();
    riepilogo.replaceChildren();
    lista.replaceChildren();
    try {
      rend.disegna();
    } catch (err) {
      console.error('ClasseStorta Userscript:', err);
      lista.replaceChildren(el('div', { className: 'vuoto', textContent: 'Non riesco a leggere questa pagina. Premi “Sito originale”.' }));
    }
    if (!lista.children.length) {
      const orig = testoDi(document.querySelector('.page-content'));
      lista.append(el('div', { className: 'vuoto', textContent: orig && orig.length < 160 ? orig : 'Niente da mostrare qui.' }));
    }
    disegnaPager();
  }

  function cambiaGrafica(stato) {
    attiva = stato;
    salva('attiva', stato);
    firma = '';
    aggiorna();
  }

  function aggiorna() {
    const inLogin = !!document.querySelector('.credenziali-container') || /\/login\.php/i.test(location.pathname);

    if (inLogin) {
      document.documentElement.classList.remove('cvx-on');
      nav.hidden = true;
      main.hidden = true;
      loginScreen.hidden = !attiva;
      riapri.hidden = attiva;
      if (attiva) aggiornaLogin();
      else document.documentElement.classList.remove('cvx-login-on');
      return;
    }

    document.documentElement.classList.remove('cvx-login-on');
    loginScreen.hidden = true;
    document.documentElement.classList.toggle('cvx-on', attiva);
    nav.hidden = !attiva;
    riapri.hidden = attiva;
    const pagina = location.pathname.split('/')[3] || 'dashboard';
    link.forEach(a => {
      const attivo = pagina === a.dataset.p || pagina.startsWith(a.dataset.p + '/');
      a.classList.toggle('qui', attivo);
      if (attivo && pagina !== ultima) {
        try { a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
      }
    });

    const modale = !!document.querySelector('.modal.show, .offcanvas.show, .swal2-container');
    nav.classList.toggle('sotto', modale);
    main.classList.toggle('sotto', modale);

    const rend = RENDER[pagina];
    main.hidden = !attiva || !rend || !!(rend.attiva && !rend.attiva());
    if (main.hidden) return;

    if (pagina !== ultima) {
      ultima = pagina;
      firma = '';
      chiaveFiltri = '';
      main.scrollTop = 0;
    }
    const inAgenda = pagina === 'agenda';
    bloccoAgenda.hidden = !inAgenda;
    bloccoGen.hidden = inAgenda;
    pagerBar.hidden = inAgenda;
    if (inAgenda) aggiornaAgenda(); else aggiornaPagina(rend, pagina);
  }


  // ---------- Export pagina (Ctrl / Cmd + S) ----------
  const NOMI_PAGINA = Object.fromEntries(PAGINE);

  function paginaCorrente() {
    if (document.querySelector('.credenziali-container') || /\/login\.php/i.test(location.pathname)) return 'login';
    return location.pathname.split('/')[3] || 'dashboard';
  }

  function nomeFileSafe(s) {
    return String(s || 'export')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9._-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 80) || 'export';
  }

  function scaricaBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function scaricaTesto(testo, filename, mime) {
    scaricaBlob(new Blob([testo], { type: mime || 'text/plain;charset=utf-8' }), filename);
  }

  function csvEscape(v) {
    const s = v == null ? '' : String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function righeAOggetti(righe) {
    return (righe || []).map(r => {
      const o = {};
      Object.entries(r.campi || {}).forEach(([k, c]) => {
        if (c && c.testo && !/^nessun/i.test(c.testo)) o[k] = c.testo;
      });
      if (r.nuova) o._nuovo = true;
      return o;
    });
  }

  function estraiDatiPagina() {
    const pagina = paginaCorrente();
    const titolo = NOMI_PAGINA[pagina] || pagina;
    const generato = new Date().toISOString();
    const base = {
      app: 'ClasseStorta',
      versione: '4.7',
      pagina,
      titolo,
      url: location.href,
      generato,
    };

    if (pagina === 'login') {
      return { ...base, tipo: 'login', dati: { messaggio: 'Nessun dato esportabile dalla schermata di login.' } };
    }

    if (pagina === 'agenda') {
      const eventi = estrai().map(e => ({
        data: e.data,
        tipo: TIPI[e.tipo] || e.tipo,
        tipo_codice: e.tipo,
        materia: e.materia || '',
        testo: e.testo,
        ora: e.ora || '',
        verifica: !!e.verifica,
        fatto: !!fatti[`${e.data}|${e.materia}|${e.testo}`],
      }));
      return { ...base, tipo: 'agenda', conteggio: eventi.length, dati: eventi };
    }

    if (pagina === 'valutazioni') {
      const righe = righeTabella();
      if (!righe.length || !righe[0].campi.Materia) {
        const generici = righeAOggetti(righe);
        return { ...base, tipo: 'tabella', conteggio: generici.length, dati: generici };
      }
      const voti = righe.map(r => {
        const [materia, peso] = t(r, 'Materia').split('\n');
        const m = r.riga.querySelector('.pg-valutazioni-mark');
        return {
          materia: (materia || '').trim(),
          peso: parseInt((peso || '').match(/\d+/)?.[0] ?? '100', 10),
          voto: m ? m.textContent.trim() : t(r, 'Voto'),
          data: dmy(t(r, 'Data')),
          tipologia: t(r, 'Tipologia'),
          docente: t(r, 'Docente'),
          nota: /^nessuna nota/i.test(t(r, 'Nota')) ? '' : t(r, 'Nota'),
        };
      });
      const per = {};
      let S = 0, P = 0;
      voti.forEach(v => {
        const n = votoNum(v.voto);
        if (n === null) return;
        const p = v.peso || 100;
        if (!per[v.materia]) per[v.materia] = { somma: 0, peso: 0, n: 0 };
        per[v.materia].somma += n * p;
        per[v.materia].peso += p;
        per[v.materia].n += 1;
        S += n * p; P += p;
      });
      const medie = Object.fromEntries(
        Object.entries(per).map(([m, a]) => [m, { media: +(a.somma / a.peso).toFixed(2), n: a.n }])
      );
      return {
        ...base,
        tipo: 'voti',
        conteggio: voti.length,
        media_generale: P ? +(S / P).toFixed(2) : null,
        medie_per_materia: medie,
        dati: voti,
      };
    }

    if (pagina === 'dashboard') {
      const todosExport = (todos || []).map(x => ({ id: x.id, testo: x.testo, fatto: !!x.fatto }));
      const widgets = [...document.querySelectorAll('.oas-widget, .widget')].map(w => ({
        titolo: testoDi(w.querySelector('h2, h3, header')) || '',
        testo: testoDi(w).slice(0, 2000),
      }));
      return {
        ...base,
        tipo: 'dashboard',
        dati: {
          todos: todosExport,
          fatti_checklist: { ...fatti },
          widgets,
        },
      };
    }

    if (pagina === 'profile') {
      const campi = [];
      document.querySelectorAll('.pg-profile .form-read-only').forEach(f => {
        campi.push({
          etichetta: testoDi(f.previousElementSibling),
          valore: testoDi(f),
        });
      });
      const conti = [...document.querySelectorAll('.pg-profile .account-item')].map(c => ({
        nome: testoDi(c.querySelector('.fw-bold')),
        info: [...c.querySelectorAll('.text-muted')].map(testoDi).filter(Boolean).join(' · '),
        selezionato: c.classList.contains('border-success'),
      }));
      return { ...base, tipo: 'profilo', dati: { campi, account: conti } };
    }

    // generico da tabella nativa
    const righe = righeTabella();
    if (righe.length) {
      const generici = righeAOggetti(righe);
      return { ...base, tipo: 'tabella', conteggio: generici.length, dati: generici };
    }

    // fallback testo pagina
    const testo = testoDi(document.querySelector('.page-content')) || testoDi(document.body);
    return {
      ...base,
      tipo: 'testo',
      dati: { testo: testo.slice(0, 50000) },
    };
  }

  function aMarkdown(payload) {
    const lines = [
      `# ${payload.titolo || payload.pagina}`,
      '',
      `> Esportato da **ClasseStorta** il ${new Date(payload.generato).toLocaleString('it-IT')}`,
      `> Pagina: \`${payload.pagina}\` · URL: ${payload.url}`,
      '',
    ];
    if (payload.tipo === 'voti') {
      if (payload.media_generale != null) lines.push(`**Media generale:** ${payload.media_generale}`, '');
      if (payload.medie_per_materia) {
        lines.push('## Medie per materia', '');
        Object.entries(payload.medie_per_materia)
          .sort((a, b) => a[0].localeCompare(b[0]))
          .forEach(([m, info]) => lines.push(`- **${m}**: ${info.media} (${info.n} valutazioni)`));
        lines.push('', '## Elenco voti', '');
      }
      (payload.dati || []).forEach(v => {
        lines.push(`### ${v.materia || '—'} — ${v.voto}`);
        if (v.data) lines.push(`- Data: ${v.data}`);
        if (v.tipologia) lines.push(`- Tipologia: ${v.tipologia}`);
        if (v.docente) lines.push(`- Docente: ${v.docente}`);
        if (v.peso && v.peso !== 100) lines.push(`- Peso: ${v.peso}%`);
        if (v.nota) lines.push(`- Nota: ${v.nota}`);
        lines.push('');
      });
    } else if (payload.tipo === 'agenda') {
      lines.push(`**${payload.conteggio || 0} eventi**`, '');
      const perGiorno = new Map();
      (payload.dati || []).forEach(e => {
        const arr = perGiorno.get(e.data) || [];
        arr.push(e);
        perGiorno.set(e.data, arr);
      });
      [...perGiorno.keys()].sort().forEach(d => {
        lines.push(`## ${d}`, '');
        perGiorno.get(d).forEach(e => {
          const flags = [e.verifica ? '⚠️ verifica' : '', e.fatto ? '✅ fatto' : ''].filter(Boolean).join(' · ');
          lines.push(`- **${e.materia || e.tipo}**${e.ora ? ` (${e.ora})` : ''}${flags ? ` — ${flags}` : ''}`);
          if (e.testo) lines.push(`  ${e.testo.replace(/\n/g, ' ')}`);
        });
        lines.push('');
      });
    } else if (payload.tipo === 'dashboard') {
      lines.push('## To-Do', '');
      (payload.dati?.todos || []).forEach(t => lines.push(`- [${t.fatto ? 'x' : ' '}] ${t.testo}`));
      lines.push('', '## Widget', '');
      (payload.dati?.widgets || []).forEach(w => {
        if (w.titolo) lines.push(`### ${w.titolo}`);
        if (w.testo) lines.push(w.testo, '');
      });
    } else if (payload.tipo === 'profilo') {
      lines.push('## Dati profilo', '');
      (payload.dati?.campi || []).forEach(c => lines.push(`- **${c.etichetta}**: ${c.valore}`));
      if (payload.dati?.account?.length) {
        lines.push('', '## Account collegati', '');
        payload.dati.account.forEach(a => lines.push(`- **${a.nome}**${a.selezionato ? ' (selezionato)' : ''} — ${a.info}`));
      }
    } else if (payload.tipo === 'tabella') {
      lines.push(`**${payload.conteggio || 0} righe**`, '');
      (payload.dati || []).forEach((row, i) => {
        lines.push(`### Voce ${i + 1}`);
        Object.entries(row).forEach(([k, v]) => {
          if (k.startsWith('_')) return;
          lines.push(`- **${k}**: ${String(v).replace(/\n/g, ' ')}`);
        });
        lines.push('');
      });
    } else if (payload.tipo === 'testo') {
      lines.push(payload.dati?.testo || '');
    } else {
      lines.push('```json', JSON.stringify(payload.dati, null, 2), '```');
    }
    lines.push('', '---', '_Generato da ClasseStorta — non ufficiale_');
    return lines.join('\n');
  }

  function aCSV(payload) {
    let rows = [];
    if (payload.tipo === 'voti' || payload.tipo === 'agenda') {
      rows = payload.dati || [];
    } else if (payload.tipo === 'tabella') {
      rows = payload.dati || [];
    } else if (payload.tipo === 'dashboard') {
      rows = (payload.dati?.todos || []).map(t => ({ testo: t.testo, fatto: t.fatto }));
    } else if (payload.tipo === 'profilo') {
      rows = (payload.dati?.campi || []).map(c => ({ etichetta: c.etichetta, valore: c.valore }));
    } else if (payload.tipo === 'testo') {
      return 'contenuto\n' + csvEscape(payload.dati?.testo || '');
    } else {
      rows = Array.isArray(payload.dati) ? payload.dati : [payload.dati];
    }
    if (!rows.length) return 'vuoto\n';
    const keys = [...new Set(rows.flatMap(r => Object.keys(r || {}).filter(k => !k.startsWith('_'))))];
    const head = keys.map(csvEscape).join(',');
    const body = rows.map(r => keys.map(k => csvEscape(r?.[k])).join(',')).join('\n');
    return head + '\n' + body + '\n';
  }

  function aTXT(payload) {
    return aMarkdown(payload)
      .replace(/^#+\s*/gm, '')
      .replace(/\*\*/g, '')
      .replace(/`/g, '')
      .replace(/^>\s?/gm, '')
      .replace(/^---$/gm, '--------------------');
  }

  function aICS(payload) {
    const eventi = payload.tipo === 'agenda' ? (payload.dati || []) : [];
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ClasseStorta//IT',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];
    eventi.forEach((e, i) => {
      if (!e.data) return;
      const uid = `cs-${e.data}-${i}@classestorta`;
      const summary = (e.materia || e.tipo || 'Evento') + (e.verifica ? ' [VERIFICA]' : '');
      const desc = (e.testo || '').replace(/\n/g, '\\n');
      const dt = e.data.replace(/-/g, '');
      lines.push(
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
        `DTSTART;VALUE=DATE:${dt}`,
        `SUMMARY:${summary.replace(/[,;]/g, ' ')}`,
        `DESCRIPTION:${desc.replace(/[,;]/g, ' ')}`,
        'END:VEVENT',
      );
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function aHTML(payload) {
    const bodyMd = aMarkdown(payload)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // light conversion
    let html = bodyMd
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/^\- (.*)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m + '</ul>')
      .replace(/\n{2,}/g, '</p><p>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8">
<title>${(payload.titolo || 'Export').replace(/</g, '')} — ClasseStorta</title>
<style>
  body{font-family:Inter,system-ui,sans-serif;max-width:800px;margin:32px auto;padding:0 20px;color:#111;line-height:1.55}
  h1{font-size:1.6rem} h2{font-size:1.25rem;margin-top:1.4em} h3{font-size:1.05rem}
  ul{padding-left:1.2em} li{margin:.25em 0}
  .meta{color:#666;font-size:.9rem;border-bottom:1px solid #ddd;padding-bottom:12px;margin-bottom:20px}
  @media print{body{margin:0;max-width:none}}
</style></head><body>
<div class="meta">Esportato da ClasseStorta · ${new Date(payload.generato).toLocaleString('it-IT')}</div>
${html}
</body></html>`;
  }

  function stampaPDF(payload) {
    const html = aHTML(payload);
    const w = window.open('', '_blank', 'noopener,noreferrer');
    if (!w) {
      // fallback: scarica HTML
      scaricaTesto(html, nomeFileSafe(`ClasseStorta_${payload.pagina}_${payload.generato.slice(0, 10)}`) + '.html', 'text/html;charset=utf-8');
      return;
    }
    w.document.open();
    w.document.write(html);
    w.document.close();
    setTimeout(() => {
      try { w.focus(); w.print(); } catch (e) {}
    }, 350);
  }

  function formatiDisponibili(payload) {
    const base = [
      { id: 'json', label: 'JSON', ext: 'json', desc: 'Dati strutturati, ideali per script e backup', mime: 'application/json;charset=utf-8' },
      { id: 'md', label: 'Markdown', ext: 'md', desc: 'Leggibile e pronto per note / Notion / Obsidian', mime: 'text/markdown;charset=utf-8' },
      { id: 'txt', label: 'Testo', ext: 'txt', desc: 'Versione semplice senza formattazione', mime: 'text/plain;charset=utf-8' },
      { id: 'html', label: 'HTML', ext: 'html', desc: 'Pagina pulita da aprire o stampare', mime: 'text/html;charset=utf-8' },
      { id: 'pdf', label: 'PDF (stampa)', ext: 'pdf', desc: 'Apre la finestra di stampa → Salva come PDF', mime: null },
    ];
    const extra = [];
    if (payload.tipo === 'voti' || payload.tipo === 'agenda' || payload.tipo === 'tabella' || payload.tipo === 'dashboard' || payload.tipo === 'profilo') {
      extra.push({ id: 'csv', label: 'CSV', ext: 'csv', desc: 'Foglio di calcolo (Excel, Google Sheets)', mime: 'text/csv;charset=utf-8' });
    }
    if (payload.tipo === 'agenda') {
      extra.push({ id: 'ics', label: 'Calendario ICS', ext: 'ics', desc: 'Importa in Google Calendar / Outlook / Apple', mime: 'text/calendar;charset=utf-8' });
    }
    return [...base.slice(0, 2), ...extra, ...base.slice(2)];
  }

  function eseguiExport(fmt, payload) {
    const stem = nomeFileSafe(`ClasseStorta_${payload.pagina}_${(payload.generato || '').slice(0, 10)}`);
    if (fmt.id === 'json') {
      scaricaTesto(JSON.stringify(payload, null, 2), stem + '.json', fmt.mime);
    } else if (fmt.id === 'md') {
      scaricaTesto(aMarkdown(payload), stem + '.md', fmt.mime);
    } else if (fmt.id === 'txt') {
      scaricaTesto(aTXT(payload), stem + '.txt', fmt.mime);
    } else if (fmt.id === 'csv') {
      scaricaTesto(aCSV(payload), stem + '.csv', fmt.mime);
    } else if (fmt.id === 'ics') {
      scaricaTesto(aICS(payload), stem + '.ics', fmt.mime);
    } else if (fmt.id === 'html') {
      scaricaTesto(aHTML(payload), stem + '.html', fmt.mime);
    } else if (fmt.id === 'pdf') {
      stampaPDF(payload);
    }
  }

  let exportOverlay = null;

  function chiudiExport() {
    if (exportOverlay) {
      exportOverlay.remove();
      exportOverlay = null;
    }
  }

  function apriExportPopup() {
    chiudiExport();
    const payload = estraiDatiPagina();
    const formati = formatiDisponibili(payload);
    const titoloPagina = payload.titolo || NOMI_PAGINA[payload.pagina] || payload.pagina;

    const overlay = el('div', { className: 'export-overlay', role: 'dialog', 'aria-modal': 'true' });
    overlay.addEventListener('click', e => { if (e.target === overlay) chiudiExport(); });

    const head = el('div', { className: 'export-head' },
      icona('download', 22),
      el('div', { style: 'flex:1' },
        el('h2', { textContent: 'Esporta pagina' }),
        el('div', { className: 'sub', textContent: titoloPagina + ' · file personalizzato, non generico' })
      ),
      el('button', {
        className: 'b', type: 'button', title: 'Chiudi (Esc)',
        onclick: chiudiExport,
      }, icona('chiudi', 16))
    );

    const meta = el('div', { className: 'export-meta' },
      el('span', { textContent: `${payload.conteggio != null ? payload.conteggio + ' elementi' : payload.tipo}` }),
      el('span', { textContent: new Date(payload.generato).toLocaleString('it-IT') }),
    );

    const grid = el('div', { className: 'export-formats' });
    formati.forEach(fmt => {
      const btn = el('button', {
        className: 'export-fmt', type: 'button',
        onclick: () => { eseguiExport(fmt, payload); chiudiExport(); },
      },
        el('strong', {},
          icona(fmt.id === 'pdf' ? 'file' : 'download', 16),
          fmt.label,
          el('span', { className: 'ext', textContent: '.' + fmt.ext })
        ),
        el('small', { textContent: fmt.desc })
      );
      grid.append(btn);
    });

    const hint = el('div', { className: 'export-hint', textContent:
      'I file sono costruiti dai dati di questa pagina (voti, agenda, tabella…). Per il PDF usa “Salva come PDF” nella finestra di stampa del browser.'
    });

    const foot = el('div', { className: 'export-foot' },
      el('button', { className: 'b', type: 'button', textContent: 'Annulla', onclick: chiudiExport })
    );

    const modal = el('div', { className: 'export-modal' },
      head,
      el('div', { className: 'export-body' }, meta, grid, hint),
      foot
    );
    overlay.append(modal);
    root.append(overlay);
    exportOverlay = overlay;
  }

  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 's') return;
    // solo quando l'UI ClasseStorta è attiva (o login)
    if (!attiva) return;
    e.preventDefault();
    e.stopPropagation();
    apriExportPopup();
  }, true);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && exportOverlay) {
      e.preventDefault();
      chiudiExport();
    }
  }, true);


  aggiorna();
  setInterval(aggiorna, 800);
})();
