<h1 align="center">Puntero — Marketing Site</h1>

<p align="center">
  A dark-mode, single-scroll landing page for <strong>Puntero</strong>, a web app for organizing<br>
  football and paddle matches with friends.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="No runtime dependencies beyond React" src="https://img.shields.io/badge/JS_animation_libraries-0-22C55E?style=flat-square">
</p>

<p align="center">
  <a href="https://puntero-landingpage.netlify.app"><strong>→ View live site</strong></a>
  &nbsp;·&nbsp;
  <a href="https://app.puntero.com.ar">The product it promotes</a>
</p>

<br>

<p align="center">
  <img src="src/assets/image/dashboard-desktop.png" alt="The Puntero product dashboard, the screenshot featured in the landing page hero" width="900">
</p>

---

## Overview

Puntero is a real product used by amateur football and paddle groups in Argentina. This
repository is its marketing site — the page that explains the product and drives sign-ups.

I built it from an empty Vite template as a deliberate exercise in two things I wanted to
get right: **a design system that scales past the first screen**, and **accessibility that
isn't bolted on at the end**. It ships with zero JavaScript animation libraries — every
interaction below is CSS.

---

## Technical decisions

The interesting part of this project isn't the markup, it's what I chose *not* to do.

### The design system lives in CSS, not in a config file

Tailwind v4 dropped `tailwind.config.js` in favour of the `@theme` directive. Every colour,
font and scale value is declared once as a CSS custom property in `src/index.css`:

```css
@theme {
  --color-primary: #22C55E;
  --color-surface: #161F2E;
  --color-ink-muted: #94A3B8;
}
```

Tailwind reads those and generates the matching utilities (`bg-primary`, `text-ink-muted`,
`border-line`, `ring-primary`…) automatically. The result is that **no component contains a
hex value** — changing the brand colour is a one-line edit that propagates everywhere.

### The button decides its own HTML element

A "button" that navigates to another site is a link, not a button — screen readers announce
them differently and keyboards treat them differently (`Enter` vs `Space`). Rather than
leave that to whoever uses the component, `Button` derives it:

```jsx
const Tag = href ? "a" : "button"
```

It also collects unlisted props with `...props`, so `onClick`, `target` or `aria-label` pass
straight through without the component needing to know about them.

### Green buttons use dark text, not white

White on `#22C55E` measures **2.2:1** contrast — it fails WCAG AA. Dark navy on the same
green measures **8.3:1**. A saturated mid-tone green is much lighter than it looks, so the
readable choice is the counterintuitive one.

### The FAQ accordion is native HTML

Built with `<details>` / `<summary>` instead of React state. That buys keyboard navigation,
screen-reader semantics and correct `aria-expanded` handling for free — all of which have to
be hand-written (and are routinely got wrong) in a custom implementation.

The shared `name="faq"` attribute makes the group exclusive, so opening one answer closes the
others, and `group-open:` handles the chevron rotation. **No JavaScript, no state, no
`useEffect`.**

### The step connectors are pseudo-elements

The "How it works" section draws a line linking its four numbered steps. Instead of adding
divider elements to the DOM, each step renders its own line with `after:` and the last one
suppresses it:

```
after:absolute after:top-6 after:left-14 after:-right-6 after:h-px after:bg-line
lg:after:block lg:last:after:hidden
```

Decorative markup stays out of the document, which keeps the list a clean `<ol>` for anyone
reading it with a screen reader.

### Knowing when *not* to abstract

Every section shares the same vertical rhythm, so a `<Section>` wrapper owns it — one source
of truth for `py-20 md:py-28 lg:py-32` plus the max-width container.

The hero deliberately opts out. It needs a full-bleed background glow positioned outside the
container, which would have meant adding `decoration` and `noContainer` props to `Section`
just to serve one caller. A component that grows boolean props to cover exceptions is harder
to read than the classes it replaced, so the hero keeps its own layout. **The abstraction
covers the common case and leaves the outlier alone.**

---

## Design system

Dark navy with an emerald accent, carried over from the product's own UI.

| Token | Value | Role |
| --- | --- | --- |
| `bg` | `#0B1120` | Page background |
| `surface` / `surface-2` | `#161F2E` / `#1B2536` | Cards and raised elements |
| `line` | `#243044` | Hairline borders |
| `primary` | `#22C55E` | Brand and calls to action |
| `accent` | `#3B82F6` | Selection and informational states |
| `ink` / `ink-muted` / `ink-dim` | `#F8FAFC` / `#94A3B8` / `#64748B` | Text hierarchy |

In dark mode, depth comes from **background contrast and hairline borders**, not shadows —
a drop shadow on a near-black surface is invisible. The `bg → surface → surface-2` ladder
does that work instead.

Spacing follows one scale throughout: `py-20 md:py-28 lg:py-32` for sections, `mt-12 md:mt-16`
from heading to content, `gap-6` between cards. Consistent rhythm is the single biggest
difference between a page that reads as designed and one that reads as assembled.

---

## Accessibility & performance

- **Keyboard** — every interactive element has a visible `focus-visible:` ring; the mobile
  menu button carries `aria-expanded`, `aria-controls` and a state-aware `aria-label`
- **Semantics** — one `<h1>`, headings descending in order, real `<header>`/`<nav>`/`<ol>`
  elements, descriptive `alt` text, decorative layers marked `aria-hidden`
- **Reduced motion** — transforms sit behind `motion-safe:`, so they disable themselves when
  the OS requests reduced motion. Colour transitions, which don't cause discomfort, stay on
- **No layout shift** — the hero screenshot's frame reserves its space via `aspect-*` before
  the image loads
- **Fonts** — Inter self-hosted through `@fontsource`, only the four weights actually used;
  no render-blocking request to Google Fonts
- **Mobile-first** — unprefixed classes describe the small screen, `md:`/`lg:` are overrides
  upward, tested at 360–414px rather than assumed

---

## Architecture

```
src/
├── components/
│   ├── layout/      # Navbar, Footer
│   ├── sections/    # Hero, Features, HowItWorks, Sports, Faq, FinalCTA
│   └── ui/          # Container, Section, SectionTitle, Button, Card
├── data/            # features, steps, sports, faq, nav
├── assets/
└── index.css        # @theme design tokens
```

Copy and content live in `src/data/` as plain arrays; sections map over them. Adding a feature
card or an FAQ entry means editing one object — no JSX involved.

---

## Stack

[React 19](https://react.dev) · [Vite 8](https://vite.dev) ·
[Tailwind CSS 4](https://tailwindcss.com) · [lucide-react](https://lucide.dev) ·
[@fontsource/inter](https://fontsource.org/fonts/inter)

## Running locally

```bash
npm install
npm run dev
```

`npm run build` produces the production bundle in `dist/`; `npm run preview` serves it.

---

<p align="center">
  <sub>Built by <a href="https://github.com/EnzoSantoni">Enzo Santoni</a> — a project made by and for the people who play.</sub>
</p>
