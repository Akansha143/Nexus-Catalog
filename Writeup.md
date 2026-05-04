# Submission Write-Up — Nexus Catalog

## Tools & Technologies

- **React 18** — Component-based UI with `useState` and `useMemo` for state and memoization
- **Vite 6** — Dev server and bundler for fast iteration
- **Plain CSS** — Scoped per-component stylesheets with CSS Custom Properties for theming; no external UI library
- **Google Fonts** — Bebas Neue (display), Syne (body), JetBrains Mono (mono)

No Material UI, no Redux, no router library — intentionally lean.

---

## ⏱️ Time Taken

The project was completed over **5 days**, working in focused sessions each day:

| Day       | Focus                                                                                                                        | Time        |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| **Day 1** | Project setup, Vite config, global CSS design system, CSS variables, font imports, color tokens                              | ~3 hrs      |
| **Day 2** | Data layer (`catalog.js`, `categoryConfig`, helpers), Navbar component, Hero section with orbs + ticker + stats              | ~4 hrs      |
| **Day 3** | `ItemCard` component with hover animations, `CategorySection` with horizontal scroll + wrap buttons, card stagger animations | ~4 hrs      |
| **Day 4** | `DetailPage` — sticky image layout, dynamic spec rendering, per-category theming, stat strip, image fallback, breadcrumb nav | ~3.5 hrs    |
| **Day 5** | `HomePage` overview grid, back-navigation scroll behavior, full responsiveness pass across all breakpoints, polish + QA      | ~3.5 hrs    |
|           | **Total**                                                                                                                    | **~18 hrs** |

---

## Idea & Approach

The core idea was to keep the app architecture as simple and direct as possible while still delivering a polished, production-quality UI.

**Navigation without a router:** `App.jsx` holds a single piece of state — `selectedItem`. When it's `null`, the HomePage renders. When it's set, the DetailPage renders. This means navigation is instant, stateless between pages is trivial, and there is zero routing library overhead.

**Data-driven theming:** A `categoryConfig` object in `catalog.js` maps each category to its accent color, gradient, tagline, and icon. Every component — cards, sections, detail pages, the navbar badge — reads from this single source. Adding a new category requires only one new entry in that config.

**Dynamic spec rendering:** The DetailPage never references a specific property by name. It simply does `item.itemprops.map(prop => ...)` and renders every label-value pair it finds. A car gets RPM; a phone gets Lens Type; the same component handles both with zero changes.

**Responsiveness:** CSS Grid collapses from two columns to one at 1024px on the DetailPage. Horizontal scroll lanes shrink card widths on mobile. The hero title uses `clamp()` for fluid scaling. All spacing adjusts at 640px breakpoints.

**Animations:** Card entrance uses staggered `cardReveal` fade-up. Spec rows in the detail view slide in from the left with `propReveal`, staggered per row via inline `animationDelay`. Hover states on cards, buttons, and the CTA arrow all use CSS transitions — no JS animation library needed.
