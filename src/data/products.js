import { images } from './images';

/**
 * SHAFAQ catalogue data.
 *
 * To add a piece: append an object below and add its photograph to
 * `src/data/images.js` under the matching category. The gallery, filters,
 * counts and grids all derive from this file.
 */

export const categories = [
  {
    id: 'all',
    label: 'All',
    index: '00',
    title: 'The Complete Archive',
    description:
      'Every piece currently held in the SHAFAQ archive — illustrated neckwear, contrast-stitched denim and tailored trousers.',
  },
  {
    id: 'ties',
    label: 'Ties',
    index: '01',
    title: 'Vintage-Inspired Neckties',
    description:
      'Expressive illustrated weaves and embroidered house emblems, finished by hand at the atelier table.',
  },
  {
    id: 'jackets',
    label: 'Denim Jackets',
    index: '02',
    title: 'Denim Jackets',
    description:
      'Boxy hooded silhouettes in heavyweight black denim, cut with crisp geometric topstitching.',
  },
  {
    id: 'pants',
    label: 'Denim Pants',
    index: '03',
    title: 'Denim Pants',
    description:
      'Wide-leg tailored denim with signature diagonal pocket seams and architectural contrast stitching.',
  },
];

export const products = [
  /* ---------------------------------- Ties --------------------------------- */
  {
    id: 'sunburst-amulet',
    name: 'Sunburst Amulet',
    category: 'ties',
    archiveNo: 'T-001',
    material: 'Embroidered silk jacquard',
    description:
      'The house emblem stitched in cream over a maroon ground, with a hand-rolled tip.',
    image: images.products.ties.sunburstAmulet,
  },
  {
    id: 'nocturne-weave',
    name: 'Nocturne Weave',
    category: 'ties',
    archiveNo: 'T-002',
    material: 'Woven silk jacquard',
    description:
      'Violet and teal bands drawn from a faded textile sample, cut on the bias.',
    image: images.products.ties.nocturneWeave,
  },
  {
    id: 'dusk-archive',
    name: 'Dusk Archive',
    category: 'ties',
    archiveNo: 'T-003',
    material: 'Printed silk twill',
    description:
      'A horizon study printed in plum and blue, finished with a matte silk lining.',
    image: images.products.ties.duskArchive,
  },
  {
    id: 'the-long-hour',
    name: 'The Long Hour',
    category: 'ties',
    archiveNo: 'T-004',
    material: 'Hand-finished silk twill',
    description:
      'Fine indigo stripes interrupted by a single pale band near the tip.',
    image: images.products.ties.longHour,
  },
  {
    id: 'faded-constellation',
    name: 'Faded Constellation',
    category: 'ties',
    archiveNo: 'T-005',
    material: 'Woven jacquard, contrast tipping',
    description:
      'Small pale motifs scattered across deep navy, as if weathered by light.',
    image: images.products.ties.fadedConstellation,
  },
  {
    id: 'maroon-monogram',
    name: 'Maroon Monogram',
    category: 'ties',
    archiveNo: 'T-006',
    material: 'Tonal jacquard',
    description:
      'A quiet monogram repeat in maroon, visible only when the light turns.',
    image: images.products.ties.maroonMonogram,
  },
  {
    id: 'ember-static',
    name: 'Ember Static',
    category: 'ties',
    archiveNo: 'T-007',
    material: 'Printed silk',
    description:
      'Rust and charcoal interference, printed from a hand-cut paper study.',
    image: images.products.ties.emberStatic,
  },
  {
    id: 'midnight-bazaar',
    name: 'Midnight Bazaar',
    category: 'ties',
    archiveNo: 'T-008',
    material: 'Illustrated silk twill',
    description:
      'A jewel-toned market scene, drawn in ink and reproduced on silk.',
    image: images.products.ties.midnightBazaar,
  },
  {
    id: 'ancient-light',
    name: 'Ancient Light',
    category: 'ties',
    archiveNo: 'T-009',
    material: 'Silk jacquard',
    description:
      'Antique gold and cream threads arranged in a sun-worn lattice.',
    image: images.products.ties.ancientLight,
  },
  {
    id: 'ochre-mirage',
    name: 'Ochre Mirage',
    category: 'ties',
    archiveNo: 'T-010',
    material: 'Woven silk',
    description:
      'Sand and ochre bands that soften into one another across the blade.',
    image: images.products.ties.ochreMirage,
  },
  {
    id: 'cypress-ink',
    name: 'Cypress Ink',
    category: 'ties',
    archiveNo: 'T-011',
    material: 'Printed silk twill',
    description:
      'Deep green foliage rendered in ink, with an almost black ground.',
    image: images.products.ties.cypressInk,
  },
  {
    id: 'blue-hour',
    name: 'Blue Hour',
    category: 'ties',
    archiveNo: 'T-012',
    material: 'Tonal silk jacquard',
    description:
      'The last blue of the evening, woven as a tonal geometric repeat.',
    image: images.products.ties.blueHour,
  },
  {
    id: 'lantern-study',
    name: 'Lantern Study',
    category: 'ties',
    archiveNo: 'T-013',
    material: 'Illustrated silk',
    description:
      'An amber lantern motif lifted from an archival plate, set on black.',
    image: images.products.ties.lanternStudy,
  },
  {
    id: 'cairo-fragment',
    name: 'Cairo Fragment',
    category: 'ties',
    archiveNo: 'T-014',
    material: 'Printed silk twill',
    description:
      'A fragmentary print in clay and indigo, cut so no two ties match.',
    image: images.products.ties.cairoFragment,
  },
  {
    id: 'violet-ledger',
    name: 'Violet Ledger',
    category: 'ties',
    archiveNo: 'T-015',
    material: 'Woven silk',
    description:
      'Fine white rule lines over violet, recalling a well-kept ledger.',
    image: images.products.ties.violetLedger,
  },
  {
    id: 'amber-relic',
    name: 'Amber Relic',
    category: 'ties',
    archiveNo: 'T-016',
    material: 'Silk jacquard',
    description:
      'Amber and black jacquard with a dry, archival hand and a subtle sheen.',
    image: images.products.ties.amberRelic,
  },
  {
    id: 'night-garden',
    name: 'Night Garden',
    category: 'ties',
    archiveNo: 'T-017',
    material: 'Botanical print on silk',
    description:
      'A dense garden print in green and plum, kept dark enough for evening.',
    image: images.products.ties.nightGarden,
  },
  {
    id: 'last-light',
    name: 'Last Light',
    category: 'ties',
    archiveNo: 'T-018',
    material: 'Illustrated silk twill',
    description:
      'The collection’s closing note: a sunset study in rust, rose and blue.',
    image: images.products.ties.lastLight,
  },

  /* -------------------------------- Jackets -------------------------------- */
  {
    id: 'nocturne-hooded-jacket',
    name: 'Nocturne Hooded Jacket',
    category: 'jackets',
    archiveNo: 'J-001',
    material: '13 oz black denim, contrast topstitch',
    description:
      'The archive’s signature silhouette: a boxy hooded jacket with white geometric seams and a heavy two-way zip.',
    image: images.products.jackets.nocturneHooded,
  },
  {
    id: 'atelier-zip-jacket',
    name: 'Atelier Zip Jacket',
    category: 'jackets',
    archiveNo: 'J-002',
    material: 'Heavyweight black denim',
    description:
      'Angular chest pockets and a raw-cut hem, built to soften with wear.',
    image: images.products.jackets.atelierZip,
  },
  {
    id: 'archive-work-jacket',
    name: 'Archive Work Jacket',
    category: 'jackets',
    archiveNo: 'J-003',
    material: '12 oz rigid denim',
    description:
      'A workwear cut with reinforced seams and a collar that sits cleanly under a shirt.',
    image: images.products.jackets.archiveWork,
  },
  {
    id: 'midnight-overshirt',
    name: 'Midnight Overshirt',
    category: 'jackets',
    archiveNo: 'J-004',
    material: 'Washed black denim',
    description:
      'An oversized layer with dropped shoulders, worn open over dark tailoring.',
    image: images.products.jackets.midnightOvershirt,
  },
  {
    id: 'emblem-hooded-jacket',
    name: 'Emblem Hooded Jacket',
    category: 'jackets',
    archiveNo: 'J-005',
    material: '13 oz black denim, embroidered emblem',
    description:
      'The hooded cut finished with the SHAFAQ sunburst embroidered at the cuff.',
    image: images.products.jackets.emblemHooded,
  },
  {
    id: 'structured-denim-blouson',
    name: 'Structured Denim Blouson',
    category: 'jackets',
    archiveNo: 'J-006',
    material: 'Coated black denim',
    description:
      'A stand collar and a clean blouson line, with the stitch work left exposed.',
    image: images.products.jackets.structuredBlouson,
  },

  /* --------------------------------- Pants --------------------------------- */
  {
    id: 'wide-leg-archive-trouser',
    name: 'Wide-Leg Archive Trouser',
    category: 'pants',
    archiveNo: 'P-001',
    material: '13 oz black denim, contrast stitch',
    description:
      'A high-rise wide leg with diagonal pocket seams and rear patch pockets.',
    image: images.products.pants.wideLegArchive,
  },
  {
    id: 'diagonal-pocket-pant',
    name: 'Diagonal Pocket Pant',
    category: 'pants',
    archiveNo: 'P-002',
    material: 'Rigid black denim',
    description:
      'The house pocket line drawn at an angle, finished with a single white rule of stitching.',
    image: images.products.pants.diagonalPocket,
  },
  {
    id: 'pleated-denim-trouser',
    name: 'Pleated Denim Trouser',
    category: 'pants',
    archiveNo: 'P-003',
    material: 'Softened black denim',
    description:
      'A single forward pleat adds volume through the leg without losing the line.',
    image: images.products.pants.pleatedDenim,
  },
  {
    id: 'nocturne-straight-pant',
    name: 'Nocturne Straight Pant',
    category: 'pants',
    archiveNo: 'P-004',
    material: '12 oz black denim',
    description:
      'A straight, slightly tapered leg cut from the same cloth as the hooded jacket.',
    image: images.products.pants.nocturneStraight,
  },
  {
    id: 'atelier-work-pant',
    name: 'Atelier Work Pant',
    category: 'pants',
    archiveNo: 'P-005',
    material: 'Heavyweight black denim',
    description:
      'Utility pockets and a clean waistband, made for long days at the table.',
    image: images.products.pants.atelierWork,
  },
  {
    id: 'contrast-stitch-trouser',
    name: 'Contrast Stitch Trouser',
    category: 'pants',
    archiveNo: 'P-006',
    material: '13 oz black denim, contrast hem',
    description:
      'The collection’s most graphic trouser: a wide leg traced with a bold contrast hem.',
    image: images.products.pants.contrastStitch,
  },
];

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
);

export const isCategoryId = (value) =>
  categories.some((category) => category.id === value);

export const getProducts = (categoryId = 'all') =>
  categoryId === 'all'
    ? products
    : products.filter((product) => product.category === categoryId);

export const getCategoryCount = (categoryId) => getProducts(categoryId).length;

export default products;
