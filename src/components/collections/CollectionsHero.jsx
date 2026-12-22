import BackgroundMedia from '../ui/BackgroundMedia';
import { images } from '../../data/images';
import { getCategoryCount } from '../../data/products';

/** Collections hero band — shares the Home hero's language, catalogued. */
export default function CollectionsHero() {
  const counts = {
    ties: getCategoryCount('ties'),
    jackets: getCategoryCount('jackets'),
    pants: getCategoryCount('pants'),
  };

  return (
    <BackgroundMedia
      image={images.collections.hero.background}
      className="border-b border-outline-variant"
      overlayClassName="bg-obsidian-black/80"
      priority
    >
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="flex max-w-3xl flex-col items-start gap-gutter-lg">
          <div
            data-anim="hero-eyebrow"
            className="flex items-center gap-gutter-md"
          >
            <span className="font-label text-label-sm uppercase text-on-surface">
              II. Curated Archive
            </span>
            <span className="h-px w-12 bg-outline" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-secondary">
              Catalogue
            </span>
          </div>

          <h1
            data-anim="hero-title"
            className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
          >
            Collections
          </h1>

          <p
            data-anim="hero-copy"
            className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
          >
            A working archive of illustrated neckties, contrast-stitched denim
            jackets and wide-leg trousers. Every piece is catalogued by hand
            and finished in small numbers at the atelier.
          </p>

          <p
            data-anim="hero-meta"
            className="font-label text-label-sm uppercase text-secondary"
          >
            {counts.ties} Neckties <span aria-hidden="true">·</span>{' '}
            {counts.jackets} Denim Jackets <span aria-hidden="true">·</span>{' '}
            {counts.pants} Denim Pants
          </p>
        </div>
      </div>
    </BackgroundMedia>
  );
}
