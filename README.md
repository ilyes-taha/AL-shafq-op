# SHAFAQ — شفق

**Before the Lights Fade** — an editorial brand showcase and product catalogue for SHAFAQ: vintage-inspired neckties, contrast-stitched denim jackets and tailored denim pants.

Built with **React + Vite + Tailwind CSS + GSAP/ScrollTrigger** (JavaScript / JSX only). This is a brand site, not a shop: there is no cart, checkout, payment or purchase flow.

---

## Quick start

```bash
npm install
npm run dev       # local dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

---

## Pages

| Route             | Page            | Notes                                                                 |
| ----------------- | --------------- | --------------------------------------------------------------------- |
| `/`               | Home            | Recreated section-for-section from the supplied `code.html` reference. |
| `/collections`    | Collections     | Category filtering (All / Ties / Denim Jackets / Denim Pants), deep-linkable via `#ties`, `#jackets`, `#pants`. |
| `/about`          | About           | Brand monograph in the same editorial system.                          |
| `/privacy-policy` | Privacy Policy  | Linked from the footer.                                                |
| `*`               | Not found       | Small editorial 404 page.                                              |

### Home fidelity

The Home page reproduces the exported Stitch design: same design tokens (colours, type scale, spacing, radii), same section order and content, same 12-column grids, and the closing signature band placed **after** the footer exactly as in the export. Layout was measured against the reference at desktop (1440px) and mobile (390px) and matches section-for-section.

Only `code.html` (Home) was included in the supplied reference, so Collections, About and Privacy Policy were designed in the same visual language using the same tokens and components.

---

## Project structure

```text
shafaq/
├── public/
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── fonts/                     # Maname (self-hosted, latin + latin-ext)
│   └── images/
│       └── brand/                 # Cream + maroon sunburst emblems extracted from the reference
├── src/
│   ├── animations/
│   │   └── gsapAnimations.js      # ScrollTrigger registration + reusable choreography
│   ├── components/
│   │   ├── about/                 # About page sections
│   │   ├── collections/           # Hero, category filter, product grid/card, catalogue
│   │   ├── home/                  # Home sections + closing signature band
│   │   ├── layout/                # Header, MobileDrawer, Footer
│   │   └── ui/                    # Media, BackgroundMedia, ButtonLink, Icon
│   ├── data/
│   │   ├── images.js              # ⬅ ALL image slots live here
│   │   ├── products.js            # ⬅ Catalogue data + categories
│   │   ├── privacyPolicy.js       # Policy copy
│   │   └── site.js                # Brand constants, navigation, contact email
│   ├── hooks/
│   │   └── useGsapScope.js        # gsap.context + matchMedia + cleanup
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Collections.jsx
│   │   ├── About.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   ├── cx.js
│   │   └── scroll.js              # Route scroll handling, smooth/hash scrolling
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js             # Design tokens from the reference
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Adding images

Every photograph is configured in **`src/data/images.js`**, grouped by page and section. Each slot has this shape:

```js
{
  src: '',            // hosted URL (https://…) or local path ('/images/…'); '' = not published yet
  alt: '…',           // accessible description
  note: '…',          // production note: what the photo is, where it is used, recommended crop
  position: '…',      // optional CSS object-position for art direction (e.g. 'center 20%')
}
```

To publish an image, paste the URL into its `src` field — for example:

```js
// src/data/images.js
home: {
  hero: {
    background: {
      src: 'https://cdn.example.com/shafaq/hero-jacket.jpg',
      alt: 'Model wearing the black hooded denim jacket against a pale wall',
      note: 'Home hero — full-bleed background (design asset image_4). Recommended 2000×1400.',
      position: 'center 20%',
    },
  },
  // …
}
```

Local images work the same way: put the file under `public/images/…` and use `src: '/images/your-file.jpg'`.

### What happens while `src` is empty

- **No broken-image icons, ever.** `Media` renders a warm archival placeholder inside the same frame (emblem watermark + small label); `BackgroundMedia` renders a dark brown gradient with a faint sunburst and then the same overlay as the design.
- **No layout shift.** Every frame has a fixed aspect ratio or height, so the composition is identical before and after the photograph is added.
- Background images keep their dark overlays, crop position and parallax once a `src` is supplied.

### Reference asset map

The five images attached with the brief map to the five graphics referenced in `code.html`:

| Design file | Subject                                    | Image keys in `src/data/images.js`                                                                                   |
| ----------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `image_1`   | Patterned tie on pale wood                 | `home.featured.ties`, `products.ties.sunburstAmulet` (+ any tie product slot)                                         |
| `image_2`   | Jacket + pants flat-lay on stone           | `home.featured.denimSet`, `about.materials`, `collections.closing.background`, `products.jackets.nocturneHooded`      |
| `image_3`   | Denim pants photographed from behind       | `home.featured.pants`, `about.studio`, `products.pants.wideLegArchive`                                               |
| `image_4`   | Model wearing the hooded denim jacket      | `home.hero.background`, `about.portrait`                                                                             |
| `image_5`   | Sewing machine stitching the sunburst mark | `home.craftsmanship.background`, `collections.hero.background`, `about.hero.background`, `about.atelierDetail`, `about.closing.background` |

The two sunburst emblems (`cream` for the header, `maroon` for the closing band) were embedded as base64 in `code.html` and are extracted to `public/images/brand/`. The favicon/apple-touch-icon are derived from the cream emblem.

Each product has its own image slot under `images.products.<category>.<name>` so every item can have unique photography later.

---

## Adding products

Product data lives in **`src/data/products.js`**:

```js
{
  id: 'new-tie',
  name: 'New Tie',
  category: 'ties',              // 'ties' | 'jackets' | 'pants'
  archiveNo: 'T-019',
  material: 'Printed silk twill',
  description: 'A short editorial line for the card.',
  image: images.products.ties.newTie, // add the matching slot in images.js
}
```

Counts in the hero, the category tabs, the group headings and the "All" index are all derived automatically. Cards stay in the responsive grid (2 columns on phones, 3 on tablets, 4 on laptops/desktops), so the ties gallery scales to any number of products without oversized cards or gaps.

Category filtering is reflected in the URL hash (`/collections#ties`), so Home's featured cards deep-link straight to the right filter.

---

## GSAP animations

- `ScrollTrigger` is registered once in `src/animations/gsapAnimations.js`.
- `useGsapScope` runs setup inside `gsap.context(...)` wrapped with `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` and reverts both on unmount or dependency change — no duplicate triggers or leaks across route changes and filter switches.
- Choreography:
  - `heroEntrance` — staggered hero eyebrow, title, copy and buttons.
  - `revealOnScroll` — restrained fade/rise for headings and copy.
  - `imageReveals` — subtle scale/fade inside fixed frames (no layout shift).
  - `staggerCards` — `ScrollTrigger.batch` for catalogue cards.
  - `parallaxBands` — slow drift on full-bleed background layers.
  - `drawRules` — optional divider draw (available in `pageChoreography`).
- Hover zooms and transitions are CSS (`transform`/`opacity` only). `.media-zoom` transitions are disabled under reduced motion.
- With `prefers-reduced-motion: reduce`, no tweens or ScrollTriggers are created; all content renders fully visible and scrolling is instant.

---

## Typography & fonts

- Maname (Mooniak) is the single family for display, headline, title, body and labels, matching the reference tokens (e.g. `display-lg` 61/67, `body-lg` 18/29, `label-sm` 12/17).
- Self-hosted subsets are in `public/fonts/`; `@font-face` rules are at the top of `src/index.css`. To use different supplied font files, drop them into `public/fonts/` and update those two `src` URLs.
- `index.html` also links Google Fonts as a fallback. Arabic glyphs (شفق) fall back to the system Arabic font as Maname has no Arabic coverage.

---

## Design tokens

`tailwind.config.js` carries the reference palette and scale: `earthy-brown #412D15`, `obsidian-black #000000`, `surface #0F0D0B`, `paper-cream #F7EFEB`, `secondary #A98C6D`, `surface-container-low #1E1B19`, etc., plus the gutter/section spacing and transition timings used in the HTML.

---

## Accessibility & behaviour

- Semantic landmarks, one `h1` per page, labelled sections, visible `focus-visible` rings on every interactive element, 44px minimum tap targets.
- Mobile navigation is a native `<dialog>` drawer: focus trapping, Escape to close, backdrop click to close, closes on route change, and locks page scroll while open.
- Route changes jump to the top (or the hash target); in-page anchors glide smoothly. `prefers-reduced-motion` is respected throughout.
- Category filter buttons expose `aria-pressed`; the catalogue is announced as a list.

---

## Notes

- `src/data/site.js` holds a placeholder contact email (`hello@shafaq.studio`). Replace it with the real address before launch — it appears in the Privacy Policy.
- The Privacy Policy is written to match what this site actually does (no accounts, carts or ad tracking; Google Fonts and hosting/CDN processing disclosed). Review it for your jurisdiction before publishing.
- For deployment under a sub-path, set `base` in `vite.config.js` and adjust the absolute `/images/…`, `/fonts/…` paths accordingly.
#   A L - s h a f q - o p  
 