/* ==========================================================================
   Pagos · tarjetas de datos bancarios con copiar al portapapeles
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, icon, escapeHTML, toast } = IPFA.utils;

  function block(p) {
    const rows = p.fields
      .map(
        (f) => `
        <button type="button" data-copy="${escapeHTML(f.value)}"
                class="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/[0.06]">
          <span class="min-w-0">
            <span class="block text-xs text-navy-400">${escapeHTML(f.label)}</span>
            <span class="block truncate font-mono text-sm text-white">${escapeHTML(f.value)}</span>
          </span>
          <span class="shrink-0 text-navy-400 transition group-hover:text-brand-300">${icon("copy", "h-4 w-4")}</span>
        </button>`
      )
      .join("");

    return `
      <div class="rounded-2xl bg-white/[0.04] p-2 ring-1 ring-white/10">
        <div class="flex items-center justify-between px-3 pb-1 pt-2">
          <p class="font-display font-semibold text-white">${escapeHTML(p.method)}</p>
          <p class="text-xs text-navy-300">${escapeHTML(p.bank)}</p>
        </div>
        ${rows}
      </div>`;
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Respaldo para navegadores sin API de portapapeles (o file://)
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(`Copiado: ${text}`);
  }

  function init() {
    const root = $('[data-render="payments"]');
    if (!root) return;
    root.innerHTML = IPFA.config.payments.map(block).join("");
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn) copy(btn.dataset.copy);
    });
  }

  IPFA.components.payments = { init };
})(window.IPFA);
