/* ==========================================================================
   FAQ · acordeón accesible
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, $$, icon, escapeHTML } = IPFA.utils;

  function item(f, i) {
    return `
      <div class="faq-item">
        <h3>
          <button type="button" id="faq-btn-${i}" aria-controls="faq-panel-${i}" aria-expanded="false"
                  class="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold text-navy-900 dark:text-white transition hover:text-brand-700 dark:hover:text-brand-300">
            ${escapeHTML(f.q)}
            <span class="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 dark:bg-white/5 text-navy-500 dark:text-navy-300 transition-transform duration-300">${icon("chevron", "h-4 w-4")}</span>
          </button>
        </h3>
        <div id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}" class="faq-panel">
          <div class="overflow-hidden"><p class="pb-6 pr-12 leading-relaxed text-navy-500 dark:text-navy-300">${escapeHTML(f.a)}</p></div>
        </div>
      </div>`;
  }

  function init() {
    const root = $('[data-render="faq"]');
    if (!root) return;
    root.innerHTML = IPFA.faq.map(item).join("");

    root.addEventListener("click", (e) => {
      const btn = e.target.closest("button[aria-controls]");
      if (!btn) return;
      const current = btn.closest(".faq-item");
      const willOpen = !current.classList.contains("is-open");
      // Solo uno abierto a la vez
      $$(".faq-item", root).forEach((it) => {
        it.classList.remove("is-open");
        $("button", it).setAttribute("aria-expanded", "false");
      });
      current.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  IPFA.components.faq = { init };
})(window.IPFA);
