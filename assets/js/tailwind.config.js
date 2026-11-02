/* ==========================================================================
   Tailwind · Tokens de diseño
   --------------------------------------------------------------------------
   Se carga DESPUÉS del CDN de Tailwind (Play CDN). Para producción se
   recomienda compilar con Tailwind CLI reutilizando este mismo objeto
   (ver README.md).
   Paleta:
     brand → verde clínico (tomado del sello IPFA)
     navy  → azul corporativo profundo (autoridad / confianza)
   ========================================================================== */
tailwind.config = {
  // Tema oscuro controlado por la clase "dark" en <html> (ver components/theme.js)
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaf3",
          100: "#d8f3e1",
          200: "#b3e6c6",
          300: "#80d2a3",
          400: "#4bb67c",
          500: "#27995f",
          600: "#1a7c4b",
          700: "#16633e",
          800: "#154f34",
          900: "#12412c",
          950: "#08241a",
        },
        navy: {
          50: "#f3f6fb",
          100: "#e4eaf4",
          200: "#c8d4e8",
          300: "#9db1d3",
          400: "#6b87b8",
          500: "#4a679d",
          600: "#385183",
          700: "#2e426a",
          800: "#1b2c4d",
          900: "#0f1d36",
          950: "#081225",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,29,54,.04), 0 8px 24px -8px rgba(15,29,54,.10)",
        lift: "0 2px 4px rgba(15,29,54,.04), 0 20px 40px -12px rgba(15,29,54,.18)",
      },
      maxWidth: {
        site: "76rem",
      },
    },
  },
};
