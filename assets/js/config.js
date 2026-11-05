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
};
