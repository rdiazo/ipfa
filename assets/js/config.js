/* ==========================================================================
   IPFA · Configuración global del sitio
   --------------------------------------------------------------------------
   Único lugar donde se editan datos de contacto, redes y datos bancarios.
   Todos los componentes leen de window.IPFA.config.
   ⚠️  Los valores marcados con "TODO" son de ejemplo: reemplázalos por los reales.
   ========================================================================== */
window.IPFA = window.IPFA || {};

window.IPFA.config = {
  brand: {
    name: "IPFA",
    fullName: "Instituto Profesional de Formación Académica C.A.",
    founded: 2012,
  },

  contact: {
    // Formato internacional SIN "+" ni espacios (lo usa wa.me)
    whatsapp: "584122569509",
    whatsappDisplay: "+58 412-256.95.09",
    email: "diazo.robertod@gmail.com",
    phone: "+58 243-000.00.00", // TODO
    address: "Maracay, estado Aragua, Venezuela", // TODO: dirección exacta
    schedule: "Lunes a viernes · 8:00 a.m. – 5:00 p.m.",
    // Embed de Google Maps (Compartir → Insertar un mapa → copiar src)
    mapEmbed:
      "https://www.google.com/maps?q=Maracay,+Aragua,+Venezuela&output=embed",
    mapLink: "https://maps.google.com/?q=Maracay,+Aragua,+Venezuela",
  },

  social: {
    instagram: "https://instagram.com/", // TODO
    facebook: "https://facebook.com/", // TODO
    youtube: "https://youtube.com/", // TODO
  },

  /* Datos para transferencias. Cada objeto se pinta como una tarjeta
     con botones de "copiar" en la sección de Pagos. */
  payments: [
    {
      method: "Transferencia bancaria",
      bank: "Banco de Venezuela", // TODO
      fields: [
        { label: "Titular", value: "Instituto Profesional de Formación Académica C.A." },
        { label: "RIF", value: "J-00000000-0" }, // TODO
        { label: "Cuenta corriente", value: "0102-0000-00-0000000000" }, // TODO
      ],
    },
    {
      method: "Pago Móvil",
      bank: "Banco de Venezuela · 0102", // TODO
      fields: [
        { label: "RIF", value: "J-00000000-0" }, // TODO
        { label: "Teléfono", value: "0414-000.00.00" }, // TODO
      ],
    },
    {
      method: "Divisas",
      bank: "Zelle / efectivo en sede", // TODO
      fields: [
        { label: "Correo Zelle", value: "pagos@ipfa.com.ve" }, // TODO
        { label: "Titular", value: "IPFA C.A." }, // TODO
      ],
    },
  ],

  /* Envío de formularios.
     - Si "endpoint" está vacío, los formularios abren WhatsApp con el mensaje
       ya redactado (no requiere servidor).
     - Para guardar los datos en una base, coloca aquí la URL de Formspree,
       Google Apps Script, tu API, etc. Se enviará un POST con JSON. */
  forms: {
    endpoint: "",
  },
};
