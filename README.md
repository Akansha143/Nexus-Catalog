# ⬡ Nexus Catalog — Premium Multi-Category Product Catalog

> A responsive, animated product catalog built with **React 18 + Vite 6**. Displays Cars, Bikes, Phones, and Computers with dynamic per-item detail pages, per-category color theming, and smooth animations — zero external UI library.

---

## 📁 Project Structure

```
nexus-catalog/
├── index.html                        # App entry HTML
├── vite.config.js                    # Vite + React plugin config
├── package.json                      # Dependencies & scripts
├── README.md                         # This file
│
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Root component — manages page state (Home ↔ Detail)
    │
    ├── styles/
    │   └── global.css                # CSS variables, reset, fonts, scrollbar, grain overlay
    │
    ├── data/
    │   └── catalog.js                # All 35 items JSON + categoryConfig (icons, accents, gradients)
    │
    ├── components/
    │   ├── Navbar.jsx                # Fixed top nav — logo, back button, category badge
    │   ├── Navbar.css
    │   ├── Hero.jsx                  # Full-screen hero with animated orbs, stats, ticker, grid bg
    │   ├── Hero.css
    │   ├── CategorySection.jsx       # Horizontal scroll row per category with scroll buttons
    │   ├── CategorySection.css
    │   ├── ItemCard.jsx              # Individual product card with hover animations
    │   └── ItemCard.css
    │
    └── pages/
        ├── HomePage.jsx              # Renders Hero + category overview grid + all CategorySections + Footer
        ├── HomePage.css
        ├── DetailPage.jsx            # Full detail view — sticky image, dynamic specs, stat strip
        └── DetailPage.css
```

---

## 🚀 Setup & Run in VS Code

### Step 1 — Open VS Code

Open VS Code and launch the integrated terminal:

```
Terminal → New Terminal   (or Ctrl + ` )
```

### Step 2 — Navigate to your projects folder

```bash
cd Desktop
# or wherever you keep your projects
```

### Step 3 — Create the project folder and copy files

```bash
mkdir nexus-catalog
cd nexus-catalog
```

Copy all files from the zip into this `nexus-catalog` directory, preserving the folder structure shown above.

### Step 4 — Install dependencies

```bash
npm install
```

Installs React, React DOM, and Vite. Takes around 30–60 seconds.

### Step 5 — Start the dev server

```bash
npm run dev
```

You'll see:

```
  VITE v6.0.5  ready in ~300ms
  ➜  Local:   http://localhost:5173/
```

### Step 6 — Open in browser

Visit **http://localhost:5173** — the app is live with hot reload enabled.

### Step 7 — Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy or zip and submit.

---

## 🛠️ Tech Stack

| Tool                      | Purpose                                                      |
| ------------------------- | ------------------------------------------------------------ |
| **React 18**              | Component-based UI, state management (`useState`, `useMemo`) |
| **Vite 6**                | Lightning-fast dev server and production bundler             |
| **Plain CSS**             | Scoped per-component CSS files — no extra styling dependency |
| **Google Fonts**          | Bebas Neue (display), Syne (body), JetBrains Mono (mono)     |
| **CSS Custom Properties** | Global design tokens — colors, spacing, radii, transitions   |

No Material UI · No Router library · No Redux · No animation library — intentionally lean and dependency-light.

---

## 💡 Approach & Implementation

### Core Navigation — Single-Page State Machine

`App.jsx` holds one piece of state: `selectedItem`. When `null` → render `HomePage`. When set → render `DetailPage`. Navigation is instant, no URL changes, no routing library overhead. The back button in `DetailPage` calls `onBack(category)`, which clears the item and auto-scrolls back to that category's section on the home page.

### Data Layer — `catalog.js`

All 35 catalog items live in a single `catalogData` array. Each item has:

- `itemname` — display name
- `category` — one of `Cars`, `Bikes`, `Phones`, `Computers`
- `image` — URL string
- `itemprops` — array of `{ label, value }` objects (varies by category)

A `categoryConfig` object maps each category to its accent color, background gradient, tagline, number watermark, and emoji. This drives the entire visual theming system — every component reads from this one config. Adding a new category needs only one new entry here.

A `getCategories()` helper groups all items by category in a single pass, used in `HomePage`.

### Home Screen

- **Hero** — Full-viewport header with four floating ambient orbs (CSS keyframe animation), a perspective grid background, live stats derived from data, and a scrolling ticker strip at the bottom.
- **Category Overview Grid** — A 4-column grid of category cards. Each card shows the category icon, name, tagline, item count, and a number watermark. Clicking scrolls smoothly to that category's section using `scrollIntoView`.
- **Category Sections** — One horizontal scroll lane per category. Each lane has left/right scroll buttons with wrapping behavior (scrolls back to start when at the end), a colored accent rule, and scroll-snap for smooth touch/trackpad behavior.
- **Item Cards** — Each card shows the product image with a zoom-on-hover effect, the first two `itemprops` as spec rows, and a "View Details" CTA with an animated arrow.

### Detail Page

- **Dynamic specs** — `item.itemprops.map()` iterates every label-value pair and renders it as a spec row automatically. No property is hardcoded. A car gets RPM; a phone gets Lens Type; the same component handles both.
- **Per-category theming** — The page background gradient, all accent colors, border highlights, and the category badge all pull from `categoryConfig` based on the item's category. The entire page re-themes itself per item.
- **Sticky image column** — On desktop the image column stays fixed as the user reads through the specs. On mobile/tablet it stacks above the info column.
- **Image fallback** — If the image URL fails to load, the category's SVG icon is shown in its place.

### Animations

| Element        | Animation                                                                   |
| -------------- | --------------------------------------------------------------------------- |
| Item cards     | Staggered `cardReveal` fade-up on mount (delay via inline `animationDelay`) |
| Hero section   | `heroFadeUp` entrance on load                                               |
| Hero orbs      | `orbFloat` — slow, organic 16s float loop                                   |
| Live dot       | `livePulse` — pulsing green glow                                            |
| Ticker         | `tickerScroll` — continuous horizontal scroll                               |
| Detail specs   | `propReveal` — slides in from left, staggered per row                       |
| Card hover     | Lifts + accent border glow + image zoom + arrow fade-in                     |
| Category cards | Lifts + radial gradient reveal + icon rotate + arrow spin                   |
| Accent bar     | `scaleX` expand from left on hover                                          |

### Responsiveness

| Breakpoint | Changes                                                         |
| ---------- | --------------------------------------------------------------- |
| `≤ 1200px` | Category overview grid drops from 4-col to 2-col                |
| `≤ 1024px` | DetailPage layout collapses from 2-col to 1-col; image unsticks |
| `≤ 900px`  | Section headers and scroll containers reduce padding            |
| `≤ 640px`  | Cards shrink to 260px; hero title uses `clamp()`; footer stacks |
| `≤ 480px`  | Navbar text trimmed; logo sub-label hidden                      |

---

## ✨ Features Summary

- ✅ Multi-category display — Cars, Bikes, Phones, Computers
- ✅ Full-screen animated hero with live stats and ticker
- ✅ Category overview grid with hover theming and smooth scroll-to-section
- ✅ Horizontal scroll lanes per category with wrapping nav buttons
- ✅ Dynamic detail page — renders any `itemprops` array automatically, no hardcoding
- ✅ Per-category color theming (gold / red / cyan / purple) across every component
- ✅ Sticky image column on desktop, stacked on mobile
- ✅ Image error fallback — shows category SVG icon if URL fails
- ✅ Back navigation scrolls user to the correct category section
- ✅ Smooth animations — entrance, hover, scroll, page transitions
- ✅ Full mobile + tablet + desktop responsiveness
- ✅ Zero external UI library dependency
- ✅ Clean component separation — easy to extend with new categories or items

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

## 📬 Submission

**Built by:** [Your Name]  
**Assignment:** Frontend Developer — Dynamic Multi-Category Catalog  
**Stack:** React 18 + Vite 6 + Plain CSS  
**Total Items:** 35 across 4 categories
