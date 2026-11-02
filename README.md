# IPFA · Landing Page

Landing one-page del **Instituto Profesional de Formación Académica C.A.** (Maracay, Aragua).
HTML5 semántico + Tailwind CSS + JavaScript vanilla, sin dependencias de compilación.

## Cómo verla

- Doble clic en `index.html` (funciona sin servidor), o
- `python -m http.server 5517` y abrir http://localhost:5517

## Estructura

```
index.html                  Maquetación de todas las secciones (comentadas)
assets/
  css/styles.css            Animaciones, estados y detalles que Tailwind no cubre
  img/logo-ipfa.jpg         Sello institucional
  js/
    tailwind.config.js      Tokens de diseño: colores brand/navy, tipografías, sombras
    config.js               ⭐ Contacto, WhatsApp, redes, datos bancarios, endpoint de formularios
    data/
      programs.js           Áreas de formación
      events.js             Próximos eventos + eventos realizados
      speakers.js           Conferencistas
      faq.js                Preguntas frecuentes
    utils.js                Íconos SVG y helpers (fechas, WhatsApp, toast…)
    components/             Un archivo por sección/comportamiento, cada uno con init()
    main.js                 Arranque: renderiza → hidrata (bindings) → comportamientos
```

## Tareas habituales

| Quiero…                              | Edito…                                  |
|--------------------------------------|-----------------------------------------|
| Cambiar WhatsApp, correo, dirección  | `assets/js/config.js` → `contact`       |
| Cambiar datos bancarios / Pago Móvil | `assets/js/config.js` → `payments`      |
| Publicar un nuevo evento             | `assets/js/data/events.js` → `upcoming` |
| Añadir un conferencista con foto     | `data/speakers.js` (`photo: "assets/img/speakers/x.jpg"`) |
| Cambiar colores de marca             | `assets/js/tailwind.config.js`          |
| Ajustar el modo oscuro               | variantes `dark:` en el HTML + bloque "Tema oscuro" en `styles.css` |

Los eventos pasados de fecha desaparecen solos de la agenda; el más próximo alimenta la cuenta regresiva del Hero.

## Formularios

Sin backend, **Inscripción** y **Registrar pago** abren WhatsApp (o el correo) con el mensaje ya redactado.
Para guardar los registros, coloca una URL en `config.forms.endpoint` (Formspree, Google Apps Script, API propia):
se enviará un `POST multipart/form-data` con todos los campos, el campo `tipo` (`enroll` | `payment`) y el comprobante adjunto.

## Producción

El Play CDN de Tailwind es ideal para desarrollo. Para producción, compila el CSS:

```bash
npm install -D tailwindcss@3
npx tailwindcss -i ./assets/css/tailwind.input.css -o ./assets/css/tailwind.css --minify
```

(con `tailwind.config.js` apuntando `content` a `index.html` y `assets/js/**/*.js`), y reemplaza el `<script>` del CDN por el `<link>` al CSS generado.

## Pendiente antes de publicar

Todos los valores marcados `TODO` en `config.js` y el contenido de `data/` son de ejemplo:
número de WhatsApp, correo, RIF, cuentas, fechas, cupos, biografías y eventos realizados.
