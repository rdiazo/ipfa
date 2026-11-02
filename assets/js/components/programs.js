/* ==========================================================================
   Áreas de formación · tarjetas
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, icon, escapeHTML } = IPFA.utils;

  function card(p, i) {
    const tags = p.tags
      .map((t) => `<span class="rounded-full bg-navy-50 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-navy-600 dark:text-navy-200">${escapeHTML(t)}</span>`)
      .join("");

    return `
      <article class="reveal group relative flex flex-col rounded-3xl bg-white dark:bg-navy-900 p-7 shadow-soft ring-1 ring-navy-100 dark:ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-brand-200" style="--reveal-delay:${(i % 3) * 80}ms">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 transition group-hover:bg-brand-600 group-hover:text-white">
          ${icon(p.icon, "h-6 w-6")}
        </span>
        <h3 class="mt-6 font-display text-xl font-bold text-navy-900 dark:text-white">${escapeHTML(p.title)}</h3>
        <p class="mt-2 flex-1 leading-relaxed text-navy-500 dark:text-navy-300">${escapeHTML(p.description)}</p>
        <div class="mt-6 flex flex-wrap gap-2">${tags}</div>
        <a data-wa="Hola IPFA, quisiera información sobre la formación en ${escapeHTML(p.title)}." target="_blank" rel="noopener"
           class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-800">
          Solicitar información ${icon("arrowRight", "h-4 w-4 transition group-hover:translate-x-1")}
        </a>
      </article>`;
  }

  function init() {
    const root = $('[data-render="programs"]');
    if (root) root.innerHTML = IPFA.programs.map(card).join("");
  }

  IPFA.components.programs = { init };
})(window.IPFA);
