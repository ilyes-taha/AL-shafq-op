# SHAFAQ — شفق
### Before the Lights Fade

An editorial brand showcase and product catalogue for **SHAFAQ**, featuring vintage-inspired neckties, contrast-stitched denim jackets, and tailored denim pants.

Built with **React + Vite + Tailwind CSS + GSAP/ScrollTrigger** (JavaScript / JSX only).

> This is a brand website, not an online shop. There is no cart, checkout, payment, or purchase flow.

---

## 1. Quick Start

```bash
npm install
npm run dev
```

Local development server: `http://localhost:5173`

Other commands:

```bash
npm run build    # Production build → dist/
npm run preview  # Preview production build
```

---

## 2. Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Recreated section-by-section from the supplied `code.html` reference. |
| `/collections` | Collections | Product catalogue with category filtering. |
| `/about` | About | Brand monograph using the same editorial design system. |
| `/privacy-policy` | Privacy Policy | Privacy information linked from the footer. |
| `*` | Not Found | Minimal editorial 404 page. |

### Collections filtering

Available categories:

- All
- Ties
- Denim Jackets
- Denim Pants

Filters are deep-linkable through URL hashes:

- `/collections#ties`
- `/collections#jackets`
- `/collections#pants`

### Home page fidelity

The Home page reproduces the exported Stitch design:

- Same design tokens (colours, typography, spacing, and radii).
- Same section order and content.
- Same 12-column grids.
- Closing signature band positioned after the footer, matching the original export.

The layout was measured against the reference at:

- Desktop: 1440px
- Mobile: 390px

Only `code.html` (Home) was included in the supplied reference. Collections, About, and Privacy Policy were designed using the same visual language, tokens, and components.

---

## 3. Project Structure

```text
shafaq/
├── public/
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── fonts/                  # Maname (Latin + Latin-ext)
│   └── images/
│       └── brand/              # Cream + maroon sunburst emblems
│
├── src/
│   ├── animations/
│   │   └── gsapAnimations.js
│   │
│   ├── components/
│   │   ├── about/
│   │   ├── collections/
│   │   ├── home/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── data/
│   │   ├── images.js
│   │   ├── products.js
│   │   ├── privacyPolicy.js
│   │   └── site.js
│   │
│   ├── hooks/
│   │   └── useGsapScope.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Collections.jsx
│   │   ├── About.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── NotFound.jsx
│   │
│   ├── utils/
│   │   ├── cx.js
│   │   └── scroll.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## 4. Adding Images

All photographs are configured in:

`src/data/images.js`

Images are grouped by page and section.

### Image slot structure

```js
{
  src: '', // Hosted URL or local path
  alt: 'Accessible image description',
  note: 'Production note describing the image',
  position: 'center 20%' // Optional CSS object-position
}
```

### Adding an image

Paste the image URL into its corresponding `src` field:

```js
home: {
  hero: {
    background: {
      src: 'https://cdn.example.com/shafaq/hero-jacket.jpg',
      alt: 'Model wearing a denim jacket',
      note: 'Home hero — full-bleed background.',
      position: 'center 20%',
    },
  },
}
```

Alternatively, use local images:

1. Place the image inside `public/images/`.
2. Reference it using:

```js
src: '/images/your-file.jpg'
```

### Empty image handling

When `src` is empty:

- **No broken images:** `Media` displays an archival placeholder with an emblem watermark.
- **No layout shift:** Frames retain fixed aspect ratios and heights.
- **Background placeholders:** `BackgroundMedia` displays a dark brown gradient with a subtle sunburst.
- **Image effects:** Overlays, crop positions, and parallax remain active once images are supplied.

### Reference asset mapping

| Design asset | Subject | Image keys |
|---|---|---|
| `image_1` | Patterned tie on pale wood | `home.featured.ties`, `products.ties.sunburstAmulet` |
| `image_2` | Jacket and pants flat-lay on stone | `home.featured.denimSet`, `about.materials`, `collections.closing.background`, `products.jackets.nocturneHooded` |
| `image_3` | Denim pants photographed from behind | `home.featured.pants`, `about.studio`, `products.pants.wideLegArchive` |
| `image_4` | Model wearing hooded denim jacket | `home.hero.background`, `about.portrait` |
| `image_5` | Sewing machine stitching the sunburst mark | `home.craftsmanship.background`, `collections.hero.background`, `about.hero.background`, `about.atelierDetail`, `about.closing.background` |

The cream and maroon sunburst emblems are extracted from `code.html` and stored in:

`public/images/brand/`

The favicon and Apple touch icon are derived from the cream emblem.

Each product also has its own image slot under `images.products` to support unique photography.

---

## 5. Adding Products

Product information is stored in:

`src/data/products.js`

### Product structure

```js
{
  id: 'new-tie',
  name: 'New Tie',
  category: 'ties',
  archiveNo: 'T-019',
  material: 'Printed silk twill',
  description: 'A short editorial line for the card.',
  image: images.products.ties.newTie,
}
```

Available categories:

- `ties`
- `jackets`
- `pants`

To add a product:

1. Add its image slot to `src/data/images.js`.
2. Import or reference the image in `products.js`.
3. Add the product object to the catalogue.

Product counts are automatically derived for the hero, category tabs, group headings, and All index.

### Responsive catalogue

| Screen | Columns |
|---|---:|
| Phones | 2 |
| Tablets | 3 |
| Laptops / Desktops | 4 |

Category filtering is reflected in the URL hash, allowing Home's featured cards to link directly to the corresponding collection.

---

## 6. GSAP Animations

GSAP and ScrollTrigger power the website's animation system.

### Architecture

- `src/animations/gsapAnimations.js`: ScrollTrigger registration and reusable animation choreography.
- `src/hooks/useGsapScope.js`: Animation lifecycle management using `gsap.context()` and `gsap.matchMedia()`.

### Available animations

| Animation | Purpose |
|---|---|
| `heroEntrance` | Staggered hero eyebrow, title, copy, and buttons. |
| `revealOnScroll` | Restrained fade and rise effects. |
| `imageReveals` | Subtle image scale and fade animations. |
| `staggerCards` | ScrollTrigger batch animations for catalogue cards. |
| `parallaxBands` | Slow movement on full-bleed backgrounds. |
| `drawRules` | Optional animated divider drawing. |

### Performance & accessibility

- ScrollTrigger is registered once.
- `gsap.context()` scopes animations and cleans them up.
- `gsap.matchMedia()` handles responsive animation preferences.
- Route changes and filter switches do not create duplicate triggers.
- Hover effects use CSS transforms and opacity.
- Reduced-motion preferences disable tweens and ScrollTriggers.
- All content remains visible when animations are disabled.

---

## 7. Typography & Fonts

**Maname (Mooniak)** is the primary typeface across the website.

It is used for:

- Display typography
- Headlines and titles
- Body text
- Labels

Reference typography tokens include:

| Token | Size / Line height |
|---|---|
| Display LG | 61 / 67 |
| Body LG | 18 / 29 |
| Label SM | 12 / 17 |

### Font configuration

Self-hosted font subsets are stored in:

`public/fonts/`

The `@font-face` declarations are located at the top of:

`src/index.css`

To replace the fonts:

1. Add the new font files to `public/fonts/`.
2. Update the corresponding URLs in `src/index.css`.

`index.html` also includes Google Fonts as a fallback.

Arabic glyphs (`شفق`) use the system Arabic font because Maname does not include Arabic character coverage.

---

## 8. Design Tokens

The design system is configured in:

`tailwind.config.js`

### Main colour palette

| Token | Hex |
|---|---|
| Earthy Brown | `#412D15` |
| Obsidian Black | `#000000` |
| Surface | `#0F0D0B` |
| Paper Cream | `#F7EFEB` |
| Secondary | `#A98C6D` |
| Surface Container Low | `#1E1B19` |

The configuration also contains:

- Typography scale
- Gutters and section spacing
- Border radii
- Transition timings

---

## 9. Accessibility & Behaviour

### Navigation

- Semantic HTML landmarks.
- One `h1` per page.
- Clearly labelled sections.
- Visible `focus-visible` rings.
- Minimum 44px interactive tap targets.

### Mobile navigation

The native mobile drawer supports:

- Focus trapping.
- Escape-to-close.
- Backdrop click-to-close.
- Automatic closing on route changes.
- Page scroll locking while open.

### Scrolling & interactions

- Route changes scroll to the top or the selected hash target.
- In-page anchors use smooth scrolling.
- `prefers-reduced-motion` is respected throughout.
- Category filter buttons expose `aria-pressed`.
- Catalogue items are announced as a list.

---

## 10. Deployment & Configuration

### Contact email

The placeholder contact email is configured in:

`src/data/site.js`

Current placeholder:

`hello@shafaq.studio`

Replace it with the actual contact address before launch. It is also referenced in the Privacy Policy.

### Privacy Policy

The policy reflects the website's actual functionality:

- No user accounts.
- No shopping cart or checkout.
- No payment processing.
- No advertising tracking.
- Google Fonts and hosting/CDN processing are disclosed.

Review the policy for your jurisdiction before publishing.

### Deployment under a sub-path

If deploying under a sub-path:

1. Update `base` in `vite.config.js`.
2. Adjust absolute `/images/...` paths.
3. Adjust absolute `/fonts/...` paths.

---

## 11. Technology Stack

| Technology | Purpose |
|---|---|
| React | UI components and page architecture |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| GSAP | Animation choreography |
| ScrollTrigger | Scroll-based animations |
| JavaScript / JSX | Application development |

---

## Project Identity

**SHAFAQ — شفق**

*Before the Lights Fade.*

An editorial exploration of vintage-inspired fashion, denim craftsmanship, and timeless design.
