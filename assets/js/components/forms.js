/* ==========================================================================
   Formularios · inscripción y registro de pago
   --------------------------------------------------------------------------
   - Pestañas Inscripción / Registrar pago
   - Selects poblados desde events.js y config.payments
   - Validación ligera en el cliente
   - Envío: si config.forms.endpoint existe → POST; si no → WhatsApp/correo
   - Botones "Reservar cupo" ([data-reserve]) preseleccionan el evento
   ========================================================================== */
window.IPFA = window.IPFA || {};
window.IPFA.components = window.IPFA.components || {};

(function (IPFA) {
  "use strict";
  const { $, $$, escapeHTML, formatDate, whatsappLink, mailtoLink, toast } = IPFA.utils;

  const GENERAL = "Información general";

  /* ---------- Pestañas ---------- */
  function activateTab(name) {
    $$('[role="tab"]').forEach((tab) => {
      const selected = tab.id === `tab-${name}`;
      tab.setAttribute("aria-selected", String(selected));
      $(`#${tab.getAttribute("aria-controls")}`).classList.toggle("hidden", !selected);
    });
  }

  function initTabs() {
    $$('[role="tab"]').forEach((tab) =>
      tab.addEventListener("click", () => activateTab(tab.id.replace("tab-", "")))
    );
  }

  /* ---------- Selects ---------- */
  function populateSelects() {
    const events = IPFA.components.events.upcoming();
    const eventOptions =
      `<option value="">Selecciona…</option>` +
      events
        .map((e) => `<option value="${escapeHTML(e.id)}">${escapeHTML(e.title)} · ${formatDate(e.date, { day: "numeric", month: "short" })}</option>`)
        .join("") +
      `<option value="general">${GENERAL}</option>`;
    $$("[data-event-select]").forEach((s) => (s.innerHTML = eventOptions));

    const methods = IPFA.config.payments
      .map((p) => `<option>${escapeHTML(p.method)}</option>`)
      .join("");
    $$("[data-method-select]").forEach((s) => (s.innerHTML = `<option value="">Selecciona…</option>${methods}`));
  }

  /** Texto legible del evento seleccionado. */
  function eventLabel(id) {
    if (!id || id === "general") return GENERAL;
    const e = IPFA.events.upcoming.find((x) => x.id === id);
    return e ? `${e.title} (${formatDate(e.date)})` : id;
  }

  /* ---------- Reservar cupo desde la agenda / hero ---------- */
  function reserve(eventId) {
    activateTab("enroll");
    const select = $("#en-event");
    if (eventId) select.value = eventId;
    $("#inscripcion").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#en-name").focus({ preventScroll: true }), 600);
  }

  function initReserveButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-reserve], [data-reserve-next]");
      if (!btn) return;
      const id = btn.dataset.reserve || IPFA.components.events.upcoming()[0]?.id;
      reserve(id);
    });
  }

  /* ---------- Validación ---------- */
  function validate(form) {
    let firstInvalid = null;
    $$("[required]", form).forEach((field) => {
      const ok = field.type === "checkbox" ? field.checked : field.checkValidity() && field.value.trim() !== "";
      field.classList.toggle("is-invalid", !ok);
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      toast("Revisa los campos marcados.", "error");
      return false;
    }
    return true;
  }

  /* ---------- Mensajes ---------- */
  function enrollMessage(d) {
    return [
      "*Nueva solicitud de inscripción · IPFA*",
      `Nombre: ${d.nombre}`,
      `Correo: ${d.correo}`,
      `Teléfono: ${d.telefono}`,
      `Perfil: ${d.perfil}`,
      `Evento: ${eventLabel(d.evento)}`,
      d.mensaje ? `Mensaje: ${d.mensaje}` : "",
    ].filter(Boolean).join("\n");
  }

  function paymentMessage(d) {
    return [
      "*Registro de pago · IPFA*",
      `Nombre: ${d.nombre}`,
      `Cédula: ${d.cedula}`,
      `Correo: ${d.correo}`,
      `Teléfono: ${d.telefono}`,
      `Evento: ${eventLabel(d.evento)}`,
      `Método: ${d.metodo}`,
      d.banco_origen ? `Banco de origen: ${d.banco_origen}` : null,
      `Referencia: ${d.referencia}`,
      `Monto: ${d.monto}`,
      `Fecha: ${d.fecha}`,
      "",
      "(Adjunto el comprobante en este chat)",
    ].filter((l) => l !== null).join("\n");
  }

  /* ---------- Envío ---------- */
  async function postToEndpoint(form, type) {
    const body = new FormData(form);
    body.append("tipo", type);
    const res = await fetch(IPFA.config.forms.endpoint, { method: "POST", body, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;

    const type = form.dataset.form; // "enroll" | "payment"
    const data = Object.fromEntries(new FormData(form).entries());
    const message = type === "enroll" ? enrollMessage(data) : paymentMessage(data);

    // 1) Con backend configurado
    if (IPFA.config.forms.endpoint) {
      try {
        await postToEndpoint(form, type);
        toast(type === "enroll" ? "¡Solicitud enviada! Te contactaremos pronto." : "¡Pago registrado! Lo validaremos en breve.");
        form.reset();
        return;
      } catch (err) {
        console.error("[IPFA] Error enviando formulario:", err);
        toast("No pudimos enviar. Te redirigimos a WhatsApp.", "error");
      }
    }

    // 2) Sin backend (o si falló): WhatsApp o correo
    if (type === "enroll" && data.canal === "correo") {
      window.location.href = mailtoLink(`Inscripción: ${eventLabel(data.evento)}`, message.replace(/\*/g, ""));
    } else {
      window.open(whatsappLink(message), "_blank", "noopener");
    }
    toast("Abriendo tu mensaje… solo debes enviarlo.");
  }

  function initForms() {
    $$("[data-form]").forEach((form) => {
      form.addEventListener("submit", handleSubmit);
      // Limpia el estado de error al corregir
      form.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));
      form.addEventListener("change", (e) => e.target.classList.remove("is-invalid"));
    });

    // Muestra el nombre del comprobante seleccionado
    const file = $("#pa-file");
    const label = $("[data-file-label]");
    if (file && label) {
      file.addEventListener("change", () => {
        if (file.files[0]) label.textContent = file.files[0].name;
      });
    }

    // Fecha de pago por defecto: hoy
    const date = $("#pa-date");
    if (date) date.valueAsDate = new Date();
  }

  function init() {
    initTabs();
    populateSelects();
    initForms();
    initReserveButtons();
  }

  IPFA.components.forms = { init, reserve };
})(window.IPFA);
