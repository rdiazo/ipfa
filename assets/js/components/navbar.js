/* ==========================================================================
   Navbar · fondo al hacer scroll, menú móvil y enlace activo por sección
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, $$, icon } = IPFA.utils;

  function init() {
    const header = $("#site-header");
    const toggle = $("[data-menu-toggle]");
    const menu = $("#mobile-menu");

    // 1. Fondo translúcido al desplazarse
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // 2. Menú móvil
    const setMenu = (open) => {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      toggle.innerHTML = icon(open ? "x" : "menu", "h-6 w-6");
      header.classList.toggle("is-scrolled", open || window.scrollY > 12);
    };
    toggle.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

    // 3. Resaltar enlace de la sección visible
    const links = $$("[data-nav-links] .nav-link");
    const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  IPFA.components.navbar = { init };
})(window.IPFA);
