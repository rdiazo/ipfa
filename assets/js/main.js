/* ==========================================================================
   main.js · punto de entrada
   --------------------------------------------------------------------------
   Orden de arranque:
     1. Componentes que generan HTML a partir de los datos
     2. Bindings (hidrata textos, enlaces e íconos, incluido el HTML generado)
     3. Comportamientos (navbar, formularios, animaciones)
   Para añadir una sección nueva: crea components/mi-seccion.js con un
   init(), inclúyelo en index.html y agrégalo a la lista correspondiente.
   ========================================================================== */
(function (IPFA) {
  "use strict";
  const c = IPFA.components;

  const renderers = [c.programs, c.events, c.speakers, c.timeline, c.payments, c.faq];
  const behaviors = [c.theme, c.navbar, c.forms, c.reveal];

  function boot() {
    renderers.forEach((m) => m.init());
    c.bindings.init();
    behaviors.forEach((m) => m.init());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window.IPFA);
