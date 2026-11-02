/* ==========================================================================
   Conferencistas · tarjetas sobre fondo oscuro
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, icon, escapeHTML, initials } = IPFA.utils;

  function avatar(s) {
    if (s.photo) {
      return `<img src="${escapeHTML(s.photo)}" alt="${escapeHTML(s.name)}" class="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10" loading="lazy" />`;
    }
    return `<span class="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-2xl font-bold text-white" aria-hidden="true">${escapeHTML(initials(s.name))}</span>`;
  }

  function card(s, i) {
    return `
      <article class="reveal group flex flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-brand-400/40" style="--reveal-delay:${i * 80}ms">
        ${avatar(s)}
        <h3 class="mt-6 font-display text-lg font-bold text-white">${escapeHTML(s.name)}</h3>
        <p class="mt-1 text-sm font-medium text-brand-300">${escapeHTML(s.specialty)}</p>
        <p class="mt-4 flex-1 text-sm leading-relaxed text-navy-300">${escapeHTML(s.bio)}</p>
        <p class="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-medium uppercase tracking-wider text-navy-400">
          ${icon("globe", "h-4 w-4")} ${escapeHTML(s.country)}
        </p>
      </article>`;
  }

  function init() {
    const root = $('[data-render="speakers"]');
    if (root) root.innerHTML = IPFA.speakers.map(card).join("");
  }

  IPFA.components.speakers = { init };
})(window.IPFA);
