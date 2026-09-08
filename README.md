<h1 align="center">
  <span>Puntero</span> — Landing
</h1>

<p align="center">
  Landing page de <strong>Puntero</strong>, la web app para organizar grupos de fútbol y pádel entre amigos.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Lucide" src="https://img.shields.io/badge/Lucide-icons-F56565?style=flat-square">
</p>

<p align="center">
  <a href="https://puntero.com.ar"><strong>Ver la landing</strong></a>
  ·
  <a href="https://app.puntero.com.ar"><strong>Ir a la app</strong></a>
</p>

<br>

<p align="center">
  <img src="src/assets/image/dashboard-desktop.png" alt="Dashboard de Puntero con los partidos jugados, los jugadores del grupo y los goles totales" width="900">
</p>

---

## Qué es esto

Puntero resuelve el quilombo de organizar los partidos con amigos: armar el grupo, sumar
jugadores, definir quién juega en cada equipo, compartir la convocatoria y llevar los goles
y las estadísticas de cada uno.

Este repo es **solo la landing** — la página promocional de scroll único que explica el
producto y lleva al registro. La app en sí vive en
[app.puntero.com.ar](https://app.puntero.com.ar).

## Secciones

| Sección | Qué muestra |
| --- | --- |
| **Navbar** | Sticky con `backdrop-blur`, navegación por anclas y menú hamburguesa en mobile |
| **Hero** | Propuesta de valor, CTAs y screenshot real del dashboard sobre un glow verde |
| **Características** | Grilla de 8 funcionalidades con íconos y hover por card |
| **Cómo funciona** | Los 4 pasos para pasar de cero a tener el partido armado |
| **Deportes** | Fútbol y pádel, con las modalidades y el detalle de un grupo por deporte |
| **FAQ** | Acordeón accesible con `<details>` / `<summary>` |
| **CTA final + Footer** | Cierre con el CTA primario repetido |

## Stack

- **[React 19](https://react.dev)** — componentes funcionales y hooks
- **[Vite 8](https://vite.dev)** — build y dev server
- **[Tailwind CSS 4](https://tailwindcss.com)** — configurado desde el CSS con `@theme`, sin `tailwind.config.js`
- **[lucide-react](https://lucide.dev)** — íconos
- **[@fontsource/inter](https://fontsource.org/fonts/inter)** — tipografía self-hosted (solo los pesos que se usan)

## Sistema de diseño

Dark navy + verde esmeralda, tomado de la estética de la app. Todos los colores viven como
tokens en `src/index.css` bajo `@theme`, así que Tailwind genera las utilidades
(`bg-surface`, `text-ink-muted`, `border-line`…) automáticamente. Cero hex sueltos en los
componentes.

| Token | Valor | Uso |
| --- | --- | --- |
| `bg` | `#0B1120` | Fondo principal |
| `surface` / `surface-2` | `#161F2E` / `#1B2536` | Cards y elementos elevados |
| `line` | `#243044` | Bordes sutiles |
| `primary` | `#22C55E` | Marca y CTAs |
| `accent` | `#3B82F6` | Selección e informativo |
| `ink` / `ink-muted` / `ink-dim` | `#F8FAFC` / `#94A3B8` / `#64748B` | Jerarquía de texto |

**Ritmo vertical:** todas las secciones comparten `py-20 md:py-28 lg:py-32` y un
`Container` de `max-w-6xl`. La consistencia del espaciado es lo que sostiene el conjunto.

## Estructura

```
src/
├── components/
│   ├── layout/      # Navbar, Footer
│   ├── sections/    # Hero, Features, HowItWorks, Sports, Faq, FinalCTA
│   └── ui/          # Container, Section, SectionTitle, Button, Card
├── data/            # Contenido separado del markup (features, steps, sports, faq, nav)
├── assets/          # Screenshots
└── index.css        # Tokens del sistema de diseño (@theme)
```

El contenido vive en `src/data/` y las secciones lo recorren con `.map()`. Para cambiar un
texto o sumar una característica no hace falta tocar JSX.

## Cómo correrlo

```bash
git clone https://github.com/EnzoSantoni/Puntero-landing.git
cd Puntero-landing
npm install
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173).

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build para revisarlo local |
| `npm run lint` | ESLint sobre todo el proyecto |

## Criterios de calidad

- **Mobile-first** — las clases sin prefijo son la versión chica; `md:` y `lg:` son overrides hacia arriba
- **Accesibilidad** — foco visible con `focus-visible:`, ARIA en el menú, headings semánticos con un solo `h1`, `alt` descriptivos
- **Movimiento respetuoso** — las animaciones van bajo `motion-safe:`, así que se desactivan solas si el sistema pide reducir movimiento
- **Sin dependencias de más** — es una landing, tiene que volar

---

<p align="center">
  <sub>Un proyecto hecho por y para los que juegan.</sub>
</p>
