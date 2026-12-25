# Landing de Puntero

Una página que explica qué es Puntero y lleva a registrarse en
`https://app.puntero.com.ar`, con un selector de fútbol o pádel en la portada.
`https://puntero.com.ar` abre en fútbol y `/padel/` en pádel (mismo contenido,
otro título al compartirlo). Lo propio de cada deporte va en
`src/data/futbol.js` y `src/data/padel.js`; lo común, **una sola vez** en
`src/data/comun.js`. React + Vite +
Tailwind v4. Se habla en **español rioplatense**: respuestas, comentarios,
textos de la página y mensajes de commit.

## De dónde sale la verdad sobre el producto

El repo de la app está al lado, en `../futbol`. **Antes de escribir qué hace
Puntero, leerlo ahí**, no acá:

- `../futbol/CLAUDE.md`: el producto, lo que se malinterpreta y los criterios
  de UI/UX.
- `../futbol/docs/PICADITO.md`, `TORNEOS.md`, `PADEL.md`: cada parte en detalle.
- `../futbol/docs/PENDIENTES.md`: lo que falta y lo descartado. Lo que está ahí
  **no se promete**.

No se inventan funciones, testimonios, precios ni cifras de uso. El alquiler de
canchas está **oculto** en la app: la landing no lo ofrece.

## Cómo se trabaja

- Rama `feature/xxx` o `fix/xxx` desde `main`, una sola a la vez. Los PR los
  abre y mergea el usuario.
- Commits con prefijo (`feat:`, `fix:`, `docs:`, `chore:`), en español.
- **Mostrar antes de commitear** lo que cambia la página.
- Antes de dar algo por terminado: `npm run lint` y `npm run build`.

## Criterios de la página

- **Sin emojis**: íconos de `lucide-react`.
- **Celular primero (390 px)**, probado; la compu no es el celular estirado.
- **WCAG AA** medido: foco visible, `alt` reales, un solo `h1`, botones y links
  reales, `prefers-reduced-motion`.
- Los colores salen de los tokens de `@theme` (`src/index.css`): sin hex en los
  componentes. Botón verde con texto oscuro.
- Los textos van en `src/data/`, separados del marcado.
- Una sola acción principal ("Empezá gratis"), repetida. Voseo.
- Ritmo vertical con `Section` y `Container`.
- Cada página es un HTML con `data-pagina`, registrada en `src/pages.jsx`; el
  build la deja escrita (`scripts/prerender.mjs`). Una página nueva se suma en
  los tres lados y en `public/sitemap.xml`.
- `/privacidad/` (`src/data/privacidad.js`) dice qué hace la app con los datos:
  si eso cambia en `../futbol`, se actualiza.

## Las capturas

Las genera `../futbol/scripts/capturas_landing.py` desde la app en local, con
datos de prueba, y quedan en `src/assets/capturas/`. **No se editan a mano ni
se usan datos de un grupo real**: si la app cambió, se vuelve a correr.

## Imágenes e ilustraciones

Las que no sean una captura ni un SVG simple las genera el usuario: se le pasa
el prompt.
