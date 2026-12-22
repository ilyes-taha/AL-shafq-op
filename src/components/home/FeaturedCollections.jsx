import { Link } from 'react-router-dom';
import Media from '../ui/Media';
import Icon from '../ui/Icon';
import { images } from '../../data/images';

const FEATURED = [
  {
    to: '/collections#ties',
    index: 'Category 01',
    title: 'Vintage-Inspired Neckties',
    description:
      'Expressive illustrated weaves and embroidered house emblems.',
    image: images.home.featured.ties,
    frame: 'aspect-[4/5] w-full',
    span: 'col-span-4 md:col-span-4 lg:col-span-5',
    placeholderLabel: 'Plate 01 — Neckties',
    imgClassName: '',
  },
  {
    to: '/collections#jackets',
    index: 'Category 02',
    title: 'Denim Jackets',
    description:
      'Boxy hooded silhouettes with crisp geometric topstitching.',
    image: images.home.featured.denimSet,
    frame: 'aspect-[3/4] w-full',
    imgClassName: 'object-top',
    placeholderLabel: 'Plate 02 — Jackets',
  },
  {
    to: '/collections#pants',
    index: 'Category 03',
    title: 'Denim Pants',
    description:
      'Wide-leg tailored denim with signature diagonal pocket seams.',
    image: images.home.featured.pants,
    frame: 'aspect-[3/4] w-full',
    placeholderLabel: 'Plate 03 — Pants',
  },
];

function CollectionCard({ item, className = '' }) {
  return (
    <Link
      to={item.to}
      data-anim="card"
      className={`group flex flex-col overflow-hidden rounded-none border border-outline-variant bg-surface-container-low transition-colors duration-state-change hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${className}`}
    >
      <Media
        image={item.image}
        className={item.frame}
        imgClassName={item.imgClassName}
        placeholderLabel={item.placeholderLabel}
      />
      <div className="flex flex-col gap-gutter-xs p-gutter-lg">
        <span className="font-label text-label-sm uppercase text-secondary">
          {item.index}
        </span>
        <h3 className="font-title text-title-lg text-on-surface">
          {item.title}
        </h3>
        <p className="font-body text-body-md text-on-surface-variant">
          {item.description}
        </p>
      </div>
    </Link>
  );
}

/** Section 3 — Featured Collections (three distinct product categories). */
export default function FeaturedCollections() {
  const [ties, ...stacked] = FEATURED;

  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="mb-gutter-xl flex flex-col justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end">
          <div>
            <span
              data-anim="reveal"
              className="font-label text-label-sm uppercase text-secondary"
            >
              II. Curated Archive
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-xs font-display text-display-md-mobile text-on-surface md:text-display-md"
            >
              Featured Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex min-h-[44px] items-center gap-gutter-xs text-secondary transition-colors duration-state-change hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="font-label text-label-lg uppercase">
              Browse Full Catalogue
            </span>
            <Icon name="arrow_forward" />
          </Link>
        </div>

        <div className="grid grid-cols-4 items-start gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <CollectionCard item={ties} className={ties.span} />

          <div className="col-span-4 grid grid-cols-2 items-start gap-gutter-lg sm:grid-cols-2 md:col-span-4 lg:col-span-7 lg:gap-gutter-xl">
            {stacked.map((item) => (
              <CollectionCard key={item.to} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
