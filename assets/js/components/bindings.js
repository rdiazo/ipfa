/* ==========================================================================
   Bindings · conecta el HTML estático con config.js
   --------------------------------------------------------------------------
   Atributos soportados:
     data-bind="ruta.al.valor"   → textContent
     data-href="ruta"            → href
     data-src="ruta"             → src
     data-wa="mensaje"           → enlace de WhatsApp con mensaje prellenado
     data-mail="asunto"          → enlace mailto
     data-icon="nombre"          → inserta ícono SVG (clase en data-icon-class)
   Se ejecuta al final para hidratar también el HTML generado por componentes.
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $$, icon, whatsappLink, mailtoLink, formatDate } = IPFA.utils;

  const get = (obj, path) => path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);

  /** Contexto de datos disponible para data-bind. */
  function buildContext() {
    const cfg = IPFA.config;
    const upcoming = IPFA.components.events.upcoming();
    const next = upcoming[0];

    return {
      ...cfg,
      year: new Date().getFullYear(),
      stats: {
        years: `+${new Date().getFullYear() - cfg.brand.founded}`,
        areas: IPFA.programs.length,
        upcoming: upcoming.length,
      },
      nextEventShort: next ? `${next.type} · ${formatDate(next.date, { month: "short", year: "numeric" })}` : "Agenda 2027",
      nextEvent: next
        ? { ...next, dateLong: formatDate(next.date), seatsLeft: `${next.seatsLeft} de ${next.seats}` }
        : { title: "Muy pronto nuevas fechas", type: "Agenda", speaker: "", dateLong: "Por anunciar", location: "Maracay", seatsLeft: "—" },
    };
  }

  function hydrateIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => {
      el.outerHTML = icon(el.dataset.icon, el.dataset.iconClass || "h-5 w-5");
    });
  }

  /** Íconos de redes sociales del footer (solo las que tengan URL). */
  function renderSocial() {
    const root = document.querySelector('[data-render="social"]');
    if (!root) return;
    const labels = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" };
    root.innerHTML = Object.entries(IPFA.config.social)
      .filter(([, url]) => url)
      .map(
        ([key, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${labels[key] || key}"
           class="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-navy-300 ring-1 ring-white/10 transition hover:bg-brand-600 hover:text-white">${icon(key, "h-5 w-5")}</a>`
      )
      .join("");
  }

  function init() {
    renderSocial();
    const ctx = buildContext();

    $$("[data-bind]").forEach((el) => {
      const value = get(ctx, el.dataset.bind);
      if (value != null) el.textContent = value;
    });
    $$("[data-href]").forEach((el) => (el.href = get(ctx, el.dataset.href) || "#"));
    $$("[data-src]").forEach((el) => (el.src = get(ctx, el.dataset.src) || ""));
    $$("[data-wa]").forEach((el) => (el.href = whatsappLink(el.dataset.wa)));
    $$("[data-mail]").forEach((el) => (el.href = mailtoLink(el.dataset.mail)));

    hydrateIcons();
  }

  IPFA.components.bindings = { init, hydrateIcons };
})(window.IPFA);
