/*!
 * PewPlay Theme — il gioco segue il tema chiaro/scuro del sito PewPlay.
 * Dentro PewPlay legge il tema della pagina che lo contiene (stesso dominio) e lo segue quando
 * cambia; aperto da solo usa le preferenze del sistema. Imposta <html data-theme="light|dark">
 * e lancia l'evento "pewplay-theme" su window (per ridisegnare il canvas).
 * Copyright (c) 2026 PewPlay · MIT License
 */
(function () {
  'use strict';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function siteRoot() {
    try { if (window.parent && window.parent !== window && window.parent.document) return window.parent.document.documentElement; } catch (e) { /* altro dominio */ }
    return null;
  }
  function detect() {
    var p = siteRoot();
    var t = p && p.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    try { t = localStorage.getItem('pewplay-theme'); } catch (e) { t = null; }
    if (t === 'light' || t === 'dark') return t;
    return media && media.matches ? 'dark' : (media ? 'light' : 'dark');
  }
  var current = null;
  function apply() {
    var t = detect();
    if (t === current) return;
    current = t;
    root.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f7f7fa' : '#0a0a0f');
    try { window.dispatchEvent(new CustomEvent('pewplay-theme', { detail: t })); } catch (e) { /* vecchi browser */ }
  }
  apply();
  var p = siteRoot();
  if (p && window.MutationObserver) new MutationObserver(apply).observe(p, { attributes: true, attributeFilter: ['data-theme'] });
  if (media) { if (media.addEventListener) media.addEventListener('change', apply); else if (media.addListener) media.addListener(apply); }
  window.addEventListener('storage', function (e) { if (e.key === 'pewplay-theme') apply(); });
  window.PewPlayTheme = { get: function () { return current; }, refresh: apply };
})();
