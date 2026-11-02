/* ==========================================================================
   Trayectoria · línea de tiempo de eventos realizados
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, escapeHTML } = IPFA.utils;

  function item(e, i) {
    return `
      <li class="reveal relative pb-10 pl-8 last:pb-0 sm:pl-10" style="--reveal-delay:${i * 60}ms">
        <span class="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-500 ring-4 ring-brand-100 dark:border-navy-950 dark:ring-brand-500/20"></span>
        <span class="font-display text-sm font-bold tracking-wide text-brand-600 dark:text-brand-400">${escapeHTML(e.year)}</span>
        <h3 class="mt-1 font-display text-xl font-bold text-navy-900 dark:text-white">${escapeHTML(e.title)}</h3>
        <p class="mt-1 text-navy-500 dark:text-navy-300">${escapeHTML(e.detail)}</p>
      </li>`;
  }

  function init() {
    const root = $('[data-render="timeline"]');
    if (root) root.innerHTML = IPFA.events.past.map(item).join("");
  }

  IPFA.components.timeline = { init };
})(window.IPFA);
