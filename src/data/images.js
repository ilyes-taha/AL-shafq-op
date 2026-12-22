/**
 * SHAFAQ — centralised image configuration.
 *
 * Every photograph on the website is defined here, grouped by page and section.
 * To publish an image, paste a hosted URL (https://…) or a local path
 * (e.g. '/images/home/hero.jpg') into the `src` field. Nothing else needs
 * editing: components read these objects directly and keep the exact frame,
 * aspect ratio and crop even while `src` is empty.
 *
 * Shape:
 *   { src: string, alt: string, note: string, position?: string }
 *
 * - `src`      hosted URL or local path. Leave '' until the asset is available.
 * - `alt`      accessible description, always provided.
 * - `note`     internal production note describing the intended photograph.
 * - `position` optional CSS object-position for art-directed crops.
 */

export const brand = {
  /** Cream sunburst emblem used in the header (extracted from the design). */
  emblemCream: {
    src: '/images/brand/shafaq-emblem-cream.png',
    alt: 'SHAFAQ sunburst emblem',
    note: 'Header emblem — cream on transparent.',
  },
  /** Maroon sunburst emblem used in the closing signature band. */
  emblemMaroon: {
    src: '/images/brand/shafaq-emblem-maroon.png',
    alt: 'SHAFAQ maroon sunburst emblem',
    note: 'Closing signature emblem — maroon on transparent.',
  },
};

export const images = {
  home: {
    hero: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104706367_sid94k.jpg',
        alt: 'Model wearing the black hooded denim jacket against a pale wall',
        note: 'Home hero — full-bleed background (design asset image_4). Recommended 2000×1400, focus point slightly above centre.',
        position: 'center 20%',
      },
    },
    featured: {
      ties: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791570063/Screenshot_2026-09-09-16-06-26-347_com.miui.videoplayer_sdgelm.jpg',
        alt: 'Vintage-inspired illustrated patterned necktie resting on raw wood',
        note: 'Home featured collection 01 — neckties (design asset image_1). Portrait 4:5.',
      },
      denimSet: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104706367_sid94k.jpg',
        alt: 'Black denim jacket and matching pants flat-laid on textured stone',
        note: 'Home featured collection 02 — denim jackets (design asset image_2). Portrait 3:4, crop to top.',
        position: 'top',
      },
      pants: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974328/alshafaq.co_14050929_104658676_cxgizp.jpg',
        alt: 'Black denim pants photographed from the rear showing contrast stitching',
        note: 'Home featured collection 03 — denim pants (design asset image_3). Portrait 3:4.',
      },
    },
    craftsmanship: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791570067/Gemini_Generated_Image_yx6n8zyx6n8zyx6n_zxjiub.jpg',
        alt: 'Sewing machine stitching the SHAFAQ sunburst emblem onto patterned silk',
        note: 'Home craftsmanship band — full-bleed background (design asset image_5). Recommended 2000×1300.',
        position: 'center',
      },
    },
    signature: {
      emblem: brand.emblemMaroon,
    },
  },

  collections: {
    hero: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104706367_sid94k.jpg',
        alt: 'Detail of the SHAFAQ sunburst emblem being embroidered',
        note: 'Collections hero — full-bleed background. Recommended 2000×1200.',
        position: 'center 30%',
      },
    },
    closing: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791570067/Gemini_Generated_Image_yx6n8zyx6n8zyx6n_zxjiub.jpg',
        alt: 'Black denim jacket and pants flat-laid on textured stone',
        note: 'Collections closing band — full-bleed background. Recommended 2000×1200.',
        position: 'center',
      },
    },
  },

  about: {
    hero: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104706367_sid94k.jpg',
        alt: 'The atelier sewing table with a patterned necktie under the needle',
        note: 'About hero — full-bleed background (design asset image_5). Recommended 2000×1300.',
        position: 'center 35%',
      },
    },
    portrait: {
      src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104706367_sid94k.jpg',
      alt: 'Model wearing the black hooded denim jacket',
      note: 'About — full-length or three-quarter portrait of the denim collection (design asset image_4). Portrait 3:4.',
      position: 'center top',
    },
    atelierDetail: {
      src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791570063/Screenshot_2026-09-09-16-06-26-347_com.miui.videoplayer_sdgelm.jpg',
      alt: 'Embroidered sunburst emblem on patterned silk in the sewing machine',
      note: 'About — atelier detail, emblem being stitched (design asset image_5). Portrait 3:4.',
    },
    studio: {
      src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974328/alshafaq.co_14050929_104658676_cxgizp.jpg',
      alt: 'Rear view of the wide-leg denim trousers with contrast stitching',
      note: 'About — studio detail of the trouser construction (design asset image_3). Portrait 3:4.',
    },
    materials: {
      src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1797974326/alshafaq.co_14050929_104514938_l9zmpi.jpg',
      alt: 'Black denim jacket and trousers folded together on stone',
      note: 'About — materials still life (design asset image_2). Landscape 4:3.',
      position: 'center',
    },
    closing: {
      background: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791570067/Gemini_Generated_Image_yx6n8zyx6n8zyx6n_zxjiub.jpg',
        alt: 'Sewing machine stitching the sunburst emblem onto silk',
        note: 'About closing band — full-bleed background (design asset image_5). Recommended 2000×1200.',
        position: 'center 40%',
      },
    },
  },

  /**
   * Product photography. Keys match `product.image` in products.js.
   * Replace a `src` here and the matching catalogue card updates automatically.
   */
  products: {
    ties: {
      sunburstAmulet: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791747677/IMG_20260909_190914_lpywce.jpg',
        alt: 'Deep maroon patterned necktie with an embroidered sunburst emblem, laid on pale wood',
        note: 'Tie — Sunburst Amulet (design asset image_1). Portrait 4:5.',
      },
      nocturneWeave: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791747677/IMG_20260909_190959_c7t2fd.jpg',
        alt: 'Violet and teal geometric woven necktie',
        note: 'Tie — Nocturne Weave. Portrait 4:5.',
      },
      duskArchive: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791747677/IMG_20260909_190940_ipuroe.jpg',
        alt: 'Purple horizon-print silk necktie',
        note: 'Tie — Dusk Archive. Portrait 4:5.',
      },
      longHour: {
        src: 'https://res.cloudinary.com/dkkx2wuf0/image/upload/v1791747678/IMG_20260909_191028_cavp4z.jpg',
        alt: 'Indigo striped necktie with hand-rolled edges',
        note: 'Tie — The Long Hour. Portrait 4:5.',
      },
      fadedConstellation: {
        src: '',
        alt: 'Navy necktie scattered with small pale motifs',
        note: 'Tie — Faded Constellation. Portrait 4:5.',
      },
      maroonMonogram: {
        src: '',
        alt: 'Maroon jacquard necktie with a tonal monogram weave',
        note: 'Tie — Maroon Monogram. Portrait 4:5.',
      },
      emberStatic: {
        src: '',
        alt: 'Rust and charcoal patterned necktie',
        note: 'Tie — Ember Static. Portrait 4:5.',
      },
      midnightBazaar: {
        src: '',
        alt: 'Dark patterned necktie with jewel-toned illustration',
        note: 'Tie — Midnight Bazaar. Portrait 4:5.',
      },
      ancientLight: {
        src: '',
        alt: 'Antique gold and cream illustrated necktie',
        note: 'Tie — Ancient Light. Portrait 4:5.',
      },
      ochreMirage: {
        src: '',
        alt: 'Ochre and sand striped necktie',
        note: 'Tie — Ochre Mirage. Portrait 4:5.',
      },
      cypressInk: {
        src: '',
        alt: 'Deep green and ink patterned necktie',
        note: 'Tie — Cypress Ink. Portrait 4:5.',
      },
      blueHour: {
        src: '',
        alt: 'Blue silk necktie with tonal jacquard pattern',
        note: 'Tie — Blue Hour. Portrait 4:5.',
      },
      lanternStudy: {
        src: '',
        alt: 'Amber illustrated necktie on dark silk',
        note: 'Tie — Lantern Study. Portrait 4:5.',
      },
      cairoFragment: {
        src: '',
        alt: 'Fragment-print necktie in clay and indigo',
        note: 'Tie — Cairo Fragment. Portrait 4:5.',
      },
      violetLedger: {
        src: '',
        alt: 'Violet striped necktie with fine white lines',
        note: 'Tie — Violet Ledger. Portrait 4:5.',
      },
      amberRelic: {
        src: '',
        alt: 'Amber and black jacquard necktie',
        note: 'Tie — Amber Relic. Portrait 4:5.',
      },
      nightGarden: {
        src: '',
        alt: 'Botanical print necktie in deep green and plum',
        note: 'Tie — Night Garden. Portrait 4:5.',
      },
      lastLight: {
        src: '',
        alt: 'Sunset-toned illustrated necktie',
        note: 'Tie — Last Light. Portrait 4:5.',
      },
    },
    jackets: {
      nocturneHooded: {
        src: '',
        alt: 'Black hooded denim jacket with white contrast topstitching',
        note: 'Jacket — Nocturne Hooded Jacket (design asset image_2 / image_4). Portrait 3:4.',
      },
      atelierZip: {
        src: '',
        alt: 'Black denim zip jacket with angular chest pockets',
        note: 'Jacket — Atelier Zip Jacket. Portrait 3:4.',
      },
      archiveWork: {
        src: '',
        alt: 'Boxy black denim work jacket with reinforced seams',
        note: 'Jacket — Archive Work Jacket. Portrait 3:4.',
      },
      midnightOvershirt: {
        src: '',
        alt: 'Oversized black denim overshirt worn open',
        note: 'Jacket — Midnight Overshirt. Portrait 3:4.',
      },
      emblemHooded: {
        src: '',
        alt: 'Hooded black denim jacket with an embroidered emblem at the cuff',
        note: 'Jacket — Emblem Hooded Jacket. Portrait 3:4.',
      },
      structuredBlouson: {
        src: '',
        alt: 'Structured black denim blouson with a stand collar',
        note: 'Jacket — Structured Denim Blouson. Portrait 3:4.',
      },
    },
    pants: {
      wideLegArchive: {
        src: '',
        alt: 'Wide-leg black denim trousers with contrast stitching',
        note: 'Pants — Wide-Leg Archive Trouser (design asset image_3). Portrait 3:4.',
      },
      diagonalPocket: {
        src: '',
        alt: 'Black denim trousers with diagonal front pocket seams',
        note: 'Pants — Diagonal Pocket Pant. Portrait 3:4.',
      },
      pleatedDenim: {
        src: '',
        alt: 'Pleated black denim trousers photographed from the side',
        note: 'Pants — Pleated Denim Trouser. Portrait 3:4.',
      },
      nocturneStraight: {
        src: '',
        alt: 'Straight-leg black denim trousers with rear patch pockets',
        note: 'Pants — Nocturne Straight Pant. Portrait 3:4.',
      },
      atelierWork: {
        src: '',
        alt: 'Workwear-inspired black denim trousers',
        note: 'Pants — Atelier Work Pant. Portrait 3:4.',
      },
      contrastStitch: {
        src: '',
        alt: 'Black denim trousers with a pronounced contrast stitch hem',
        note: 'Pants — Contrast Stitch Trouser. Portrait 3:4.',
      },
    },
  },
};

/** True when an image slot has a usable source. */
export const hasImage = (image) => Boolean(image && image.src);

export default images;
