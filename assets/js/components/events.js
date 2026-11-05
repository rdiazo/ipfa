/* ==========================================================================
   Agenda · filtros, tarjetas de eventos y cuenta regresiva del Hero
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, $$, icon, escapeHTML, parseDate, formatDate } = IPFA.utils;

  /** Eventos futuros ordenados por fecha (el primero es el más próximo). */
  function upcoming() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return IPFA.events.upcoming
      .filter((e) => parseDate(e.date) >= today)
      .sort((a, b) => parseDate(a.date) - parseDate(b.date));
  }

  /** Mensaje de WhatsApp para reservar cupo en un evento. */
  function reserveMessage(e) {
    return `Hola IPFA, quiero reservar mi cupo en: ${e.title} (${formatDate(e.date)}).`;
  }

  /* ---------- Tarjeta ---------- */
  function card(e) {
    const d = parseDate(e.date);
    const day = d.getDate();
    const month = d.toLocaleDateString("es-VE", { month: "short" }).replace(".", "");
    const pct = Math.round(((e.seats - e.seatsLeft) / e.seats) * 100);
    const lowSeats = e.seatsLeft / e.seats <= 0.3;

    return `
      <article class="reveal group flex flex-col gap-6 rounded-3xl bg-white dark:bg-navy-900 p-6 shadow-soft ring-1 ring-navy-100 dark:ring-white/10 transition duration-300 hover:shadow-lift sm:flex-row sm:p-7" data-event-type="${escapeHTML(e.type)}">
        <!-- Fecha -->
        <div class="flex shrink-0 items-center gap-4 sm:flex-col sm:items-stretch sm:gap-0">
          <div class="flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-navy-900 text-white dark:bg-white/10">
            <span class="font-display text-3xl font-extrabold leading-none">${day}</span>
            <span class="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-300">${month}</span>
          </div>
          <span class="rounded-full bg-brand-50 dark:bg-brand-500/10 px-3 py-1 text-center text-xs font-semibold text-brand-700 dark:text-brand-300 sm:mt-3">${escapeHTML(e.type)}</span>
        </div>

        <!-- Detalle -->
        <div class="flex flex-1 flex-col">
          <h3 class="font-display text-xl font-bold leading-snug text-navy-900 dark:text-white">${escapeHTML(e.title)}</h3>
          <p class="mt-1 text-sm font-medium text-brand-700 dark:text-brand-300">${escapeHTML(e.speaker)}</p>

          <ul class="mt-4 grid gap-2 text-sm text-navy-500 dark:text-navy-300 sm:grid-cols-2">
            <li class="flex items-center gap-2">${icon("clock", "h-4 w-4 text-navy-400")}${escapeHTML(e.time)}</li>
            <li class="flex items-center gap-2">${icon("pin", "h-4 w-4 text-navy-400")}${escapeHTML(e.location)}</li>
          </ul>

          <!-- Cupos -->
          <div class="mt-5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium ${lowSeats ? "text-amber-600" : "text-navy-500 dark:text-navy-300"}">${lowSeats ? "¡Últimos cupos!" : "Cupos disponibles"}</span>
              <span class="text-navy-400">${e.seatsLeft} de ${e.seats}</span>
            </div>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-navy-100 dark:bg-white/10">
              <div class="h-full rounded-full ${lowSeats ? "bg-amber-500" : "bg-brand-500"}" style="width:${pct}%"></div>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a data-wa="${escapeHTML(reserveMessage(e))}" target="_blank" rel="noopener"
               class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700">
              Reservar cupo ${icon("arrowRight", "h-4 w-4")}
            </a>
            <a data-wa="Hola IPFA, quisiera más información sobre: ${escapeHTML(e.title)} (${formatDate(e.date)})." target="_blank" rel="noopener"
               class="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-navy-700 dark:text-navy-100 transition hover:bg-navy-50 dark:hover:bg-white/5">
              ${icon("whatsapp", "h-4 w-4 text-brand-600 dark:text-brand-400")} Consultar
            </a>
            <span class="ml-auto text-right leading-tight">
              <span class="block text-[11px] uppercase tracking-wider text-navy-400">Inversión</span>
              <span class="text-sm font-semibold text-navy-900 dark:text-white">${escapeHTML(e.price)}</span>
            </span>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Filtros (generados según los tipos existentes) ---------- */
  function renderFilters(list) {
    const root = $('[data-render="event-filters"]');
    if (!root) return;
    const types = ["Todos", ...new Set(list.map((e) => e.type))];
    root.innerHTML = types
      .map(
        (t, i) => `<button type="button" class="filter-btn rounded-full border border-navy-200 dark:border-white/15 px-4 py-2 text-sm font-medium text-navy-600 dark:text-navy-200 transition hover:border-navy-400" data-filter="${escapeHTML(t)}" aria-pressed="${i === 0}">${escapeHTML(t)}</button>`
      )
      .join("");

    root.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-filter]");
      if (!btn) return;
      const type = btn.dataset.filter;
      $$("[data-filter]", root).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      $$("[data-event-type]").forEach((card) => {
        card.hidden = type !== "Todos" && card.dataset.eventType !== type;
      });
    });
  }

  /* ---------- Cuenta regresiva del Hero ---------- */
  function initCountdown(next) {
    const root = $("[data-countdown]");
    if (!root || !next) return;
    const target = parseDate(next.date).getTime();
    const pad = (n) => String(n).padStart(2, "0");
    const set = (k, v) => ($(`[data-cd="${k}"]`, root).textContent = pad(v));

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      set("d", Math.floor(diff / 864e5));
      set("h", Math.floor((diff / 36e5) % 24));
      set("m", Math.floor((diff / 6e4) % 60));
      set("s", Math.floor((diff / 1e3) % 60));
    };
    tick();
    setInterval(tick, 1000);
  }

  function init() {
    const list = upcoming();
    const root = $('[data-render="events"]');
    if (root) {
      root.innerHTML = list.length
        ? list.map(card).join("")
        : `<p class="rounded-3xl border border-dashed border-navy-200 dark:border-white/15 p-10 text-center text-navy-500 dark:text-navy-300 lg:col-span-2">Pronto anunciaremos nuevas fechas. Escríbenos para recibir la agenda.</p>`;
    }
    renderFilters(list);
    initCountdown(list[0]);

    // "Reservar mi cupo" del Hero → WhatsApp con el evento más próximo (lo hidrata bindings.js)
    const heroReserve = $("[data-reserve-next]");
    if (heroReserve && list[0]) heroReserve.dataset.wa = reserveMessage(list[0]);
  }

  IPFA.components.events = { init, upcoming };
})(window.IPFA);
