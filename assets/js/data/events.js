/* ==========================================================================
   Agenda de eventos
   --------------------------------------------------------------------------
   - upcoming: próximos eventos (se ordenan por fecha automáticamente y el
     más cercano alimenta la cuenta regresiva del Hero).
   - past: eventos realizados (sección "Trayectoria").
   Fechas en formato ISO (AAAA-MM-DD). Cupos: "seats" (total) / "seatsLeft".
   ⚠️  Contenido de ejemplo: reemplazar por la agenda real.
   ========================================================================== */
window.IPFA = window.IPFA || {};

window.IPFA.events = {
  upcoming: [
    {
      id: "jornada-cirugia-2027",
      type: "Jornada",
      area: "cirugia",
      title: "Jornada Internacional de Cirugía Bucal",
      speaker: "Dr. Cosme Gay Escoda",
      date: "2027-02-20",
      time: "8:00 a.m. – 5:00 p.m.",
      location: "Maracay, Aragua",
      modality: "Presencial",
      seats: 120,
      seatsLeft: 34,
      price: "Consultar",
    },
    {
      id: "diplomado-ortodoncia-2027",
      type: "Diplomado",
      area: "ortodoncia",
      title: "Diplomado en Ortodoncia Clínica",
      speaker: "Dr. Oscar Quirós",
      date: "2027-01-16",
      time: "Sábados · 8 módulos",
      location: "Sede IPFA, Maracay",
      modality: "Presencial",
      seats: 30,
      seatsLeft: 9,
      price: "Consultar",
    },
    {
      id: "curso-implantes-2026",
      type: "Curso",
      area: "implantologia",
      title: "Curso Hands-on de Implantología Básica",
      speaker: "Equipo docente IPFA",
      date: "2026-12-05",
      time: "8:00 a.m. – 4:00 p.m.",
      location: "Sede IPFA, Maracay",
      modality: "Presencial",
      seats: 20,
      seatsLeft: 6,
      price: "Consultar",
    },
    {
      id: "webinar-endo-2027",
      type: "Webinar",
      area: "endodoncia",
      title: "Endodoncia Mecanizada: claves clínicas",
      speaker: "Equipo docente IPFA",
      date: "2027-03-13",
      time: "7:00 p.m. – 9:00 p.m.",
      location: "En línea",
      modality: "Online",
      seats: 300,
      seatsLeft: 300,
      price: "Gratuito",
    },
  ],

  past: [
    {
      year: "2025",
      title: "Jornada de Ortodoncia y Ortopedia Maxilar",
      detail: "Más de 200 asistentes de todo el país.",
    },
    {
      year: "2024",
      title: "Congreso de Cirugía Bucal y Maxilofacial",
      detail: "Ponentes nacionales e internacionales.",
    },
    {
      year: "2023",
      title: "Ciclo de talleres de Odontología Estética",
      detail: "4 talleres prácticos con modelos y pacientes.",
    },
    {
      year: "2019",
      title: "Primera Jornada Internacional IPFA",
      detail: "El inicio de nuestras alianzas internacionales.",
    },
    {
      year: "2012",
      title: "Fundación del IPFA",
      detail: "Nace en Maracay con la misión de elevar la formación odontológica.",
    },
  ],
};
