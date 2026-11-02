/* ==========================================================================
   Utilidades compartidas + set de íconos SVG
   --------------------------------------------------------------------------
   Expuesto como window.IPFA.utils y window.IPFA.icons.
   ========================================================================== */
window.IPFA = window.IPFA || {};

(function (IPFA) {
  "use strict";

  /* ---------------------------------------------------------------------
     Íconos (trazo 1.75, 24×24). Solo el contenido interno del <svg>.
     --------------------------------------------------------------------- */
  const icons = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2A6.5 6.5 0 0 1 21.5 20"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    phone: '<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4L7.5 21l4.5-2.5 4.5 2.5-1.1-7.6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5S9.6 5.9 12 3.5z"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    // Áreas clínicas
    tooth: '<path d="M7.5 3.5c-2.6 0-4 2-4 4.6 0 2.3 1 3.6 1.6 5.6.6 2 .8 6.8 2.7 6.8 1.7 0 1.7-4.6 4.2-4.6s2.5 4.6 4.2 4.6c1.9 0 2.1-4.8 2.7-6.8.6-2 1.6-3.3 1.6-5.6 0-2.6-1.4-4.6-4-4.6-1.9 0-2.6 1.1-4.5 1.1S9.4 3.5 7.5 3.5z"/>',
    aligner: '<path d="M3 10c2-3 5-4.5 9-4.5s7 1.5 9 4.5"/><path d="M3 14c2 3 5 4.5 9 4.5s7-1.5 9-4.5"/><path d="M7 8.2v7.6M12 7.5v9M17 8.2v7.6"/><path d="M3 12h18"/>',
    scalpel: '<path d="M14.5 4.5l5 5-9.5 9.5H5v-5l9.5-9.5z"/><path d="M12 7l5 5M5 19l3-3"/>',
    implant: '<path d="M8 3.5h8l-1 4H9l-1-4z"/><path d="M9.5 7.5h5l-.5 2h-4zM10 9.5h4l-.5 2h-3zM10.5 11.5h3l-.5 2h-2zM11 13.5h2l-.4 2.5h-1.2z"/><path d="M12 16v4.5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    // Redes (relleno)
    whatsapp:
      '<path fill="currentColor" stroke="none" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.5-.2z"/>',
    instagram:
      '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
    facebook: '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5z"/>',
    youtube:
      '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10 9.2v5.6l4.8-2.8L10 9.2z" fill="currentColor"/>',
  };

  /** Devuelve un <svg> listo para insertar en HTML. */
  function icon(name, cls = "h-5 w-5") {
    const body = icons[name] || "";
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------------------------------------------------------------------
     Helpers DOM / formato
     --------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHTML(str = "") {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }

  /** Parsea "AAAA-MM-DD" como fecha local (evita desfase por zona horaria). */
  function parseDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDate(iso, opts = { day: "numeric", month: "long", year: "numeric" }) {
    return parseDate(iso).toLocaleDateString("es-VE", opts);
  }

  function initials(name = "") {
    return name
      .replace(/^(Dr|Dra)\.?\s+/i, "")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }

  /** Enlace wa.me con mensaje prellenado. */
  function whatsappLink(message = "") {
    const num = IPFA.config.contact.whatsapp;
    return `https://wa.me/${num}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  }

  function mailtoLink(subject = "", body = "") {
    const params = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
    return `mailto:${IPFA.config.contact.email}?${params}`;
  }

  /** Notificación breve en la esquina inferior. */
  function toast(message, type = "success") {
    const root = $("#toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.setAttribute("role", "status");
    el.className =
      "toast pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-lift " +
      (type === "error" ? "bg-red-600 text-white" : "bg-navy-900 text-white");
    el.innerHTML = `${icon(type === "error" ? "x" : "check", "h-4 w-4 shrink-0")}<span>${escapeHTML(message)}</span>`;
    root.appendChild(el);
    setTimeout(() => el.classList.add("toast-out"), 3200);
    setTimeout(() => el.remove(), 3600);
  }

  IPFA.icons = icons;
  IPFA.utils = { icon, $, $$, escapeHTML, parseDate, formatDate, initials, whatsappLink, mailtoLink, toast };
})(window.IPFA);
