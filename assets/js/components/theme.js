/* ==========================================================================
   Tema claro / oscuro
   --------------------------------------------------------------------------
   - La clase "dark" en <html> activa las variantes dark: de Tailwind.
   - Preferencia guardada en localStorage ("ipfa-theme": "light" | "dark").
   - Sin preferencia guardada, sigue al sistema operativo (y a sus cambios).
   - Un script mínimo en <head> aplica el tema antes de pintar (sin parpadeo).
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $$ } = IPFA.utils;

  const KEY = "ipfa-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function stored() {
    try { return localStorage.getItem(KEY); } catch { return null; }
  }

  function save(theme) {
    try { localStorage.setItem(KEY, theme); } catch { /* modo privado: solo esta visita */ }
  }

  function apply(theme) {
    const dark = theme === "dark";
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#081225" : "#ffffff");
    $$("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      btn.setAttribute("aria-pressed", String(dark));
    });
  }

  const current = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");

  function init() {
    apply(stored() || (media.matches ? "dark" : "light"));

    $$("[data-theme-toggle]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const next = current() === "dark" ? "light" : "dark";
        const root = document.documentElement;
        root.classList.add("theme-transition");
        save(next);
        apply(next);
        setTimeout(() => root.classList.remove("theme-transition"), 350);
      })
    );

    // Si el usuario nunca eligió, acompaña los cambios del sistema
    media.addEventListener("change", (e) => {
      if (!stored()) apply(e.matches ? "dark" : "light");
    });
  }

  IPFA.components.theme = { init };
})(window.IPFA);
