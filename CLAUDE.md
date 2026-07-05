# Permanent Beauty Co — web

Web one-page para un estudio de micropigmentación en Barcelona. La artista es Olivia.
Servicios: cejas (microblading, powder brows, mixtas, diseño, laminado), labios
(acuarela, full color, hidratación), mirada (softliner clásico y cat eye) y pestañas
(lifting / laminado).

## Estructura
- `public/index.html` — contenido (hero, servicios, sobre mí, galería, reservar, reviews, FAQ, contacto)
- `public/styles.css` — estilos (sistema de diseño abajo)
- `public/script.js` — header al hacer scroll, animaciones reveal, envío del formulario por WhatsApp (variable WHATSAPP)
- `public/images/` — fotos reales del estudio, resultados y cabina
- `firebase.json` / `.firebaserc` — despliegue en Firebase Hosting

## Sistema de diseño
- Paleta: tinta cálida #16120E, crema #F3EEE6, dorado/champán #C7A57B, texto #2A2522.
- Tipos: Bodoni Moda (titulares Didot), Pinyon Script (acentos), Jost (texto).
- Gesto distintivo: "constelación de servicios" — iconos de línea finos unidos por
  hilos dorados con nodos, agrupados por categoría.
- Ritmo: se alternan secciones oscuras (foto + overlay oscuro `.dark-overlay`) con
  secciones crema (`.sec.light`). Para una sección con foto de fondo: clase `ph` +
  `style="background-image:url(images/...)"`.

## Pendiente (datos reales a sustituir)
- Número de WhatsApp: variable `WHATSAPP` en `script.js` y enlaces `wa.me` en `index.html`.
- Email, dirección exacta y horario en la sección de contacto.
- Foto de la artista (Olivia): ahora "Sobre mí" y "Contacto" usan fotos de cabina/clienta.
- Las reviews son reales (extraídas de Instagram). Se pueden añadir más en `index.html`.

## Posibles mejoras
- Formulario que envíe a email (Firebase Functions + servicio de correo, o Formspree).
- Precios por servicio / página de tarifas.
- SEO: Open Graph, favicon, sitemap. Meta description ya incluida.
- Aviso legal y política de privacidad.
