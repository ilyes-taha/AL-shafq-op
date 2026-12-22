import { categories, categoryById, getProducts } from '../../data/products';
import {
  imageReveals,
  revealOnScroll,
  staggerCards,
} from '../../animations/gsapAnimations';
import { useGsapScope } from '../../hooks/useGsapScope';
import ProductGrid from './ProductGrid';

/**
 * The catalogue itself. `activeCategory` drives both the visible pieces and
 * the animation scope, so filtered results re-enter with the same restrained
 * staggered reveal and previous ScrollTriggers are cleaned up.
 */
export default function Catalogue({ activeCategory }) {
  const scopeRef = useGsapScope(
    (root) => {
      revealOnScroll(root);
      imageReveals(root);
      staggerCards(root);
    },
    [activeCategory],
  );

  const isAll = activeCategory === 'all';
  const active = categoryById[activeCategory] || categoryById.all;
  const groups = isAll
    ? categories.filter((category) => category.id !== 'all')
    : [active];
  const total = getProducts('all').length;

  return (
    <div ref={scopeRef} id="catalogue" className="bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        {isAll ? (
          <p
            data-anim="reveal"
            className="mb-gutter-xl flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs border-b border-outline-variant pb-gutter-lg font-label text-label-sm uppercase text-on-surface-variant"
          >
            <span className="text-secondary">
              Showing all {total} pieces
            </span>
            <span className="hidden h-px w-8 bg-outline sm:inline-block" aria-hidden="true" />
            <span>Select a category above to narrow the archive</span>
          </p>
        ) : (
          <header className="mb-gutter-xl flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span
                data-anim="reveal"
                className="block font-label text-label-sm uppercase text-secondary"
              >
                {active.index} <span aria-hidden="true">—</span>{' '}
                {getProducts(active.id).length} pieces in the archive
              </span>
              <h2
                data-anim="reveal"
                className="mt-gutter-xs text-balance font-display text-display-md-mobile text-on-surface md:text-display-md"
              >
                {active.title}
              </h2>
              <p
                data-anim="reveal"
                className="mt-gutter-md max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
              >
                {active.description}
              </p>
            </div>
            <p
              data-anim="reveal"
              className="shrink-0 pb-1 font-label text-label-sm uppercase text-on-surface-variant"
            >
              {active.label} <span aria-hidden="true">/</span> Catalogue
            </p>
          </header>
        )}

        <div className="flex flex-col gap-section md:gap-section-lg">
          {groups.map((category) => {
            const items = getProducts(category.id);

            return (
              <section
                key={category.id}
                aria-labelledby={`archive-group-${category.id}`}
              >
                {isAll && (
                  <header className="mb-gutter-lg flex items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md md:mb-gutter-xl">
                    <div>
                      <span
                        data-anim="reveal"
                        className="block font-label text-label-sm uppercase text-secondary"
                      >
                        {category.index} <span aria-hidden="true">—</span>{' '}
                        {category.label}
                      </span>
                      <h2
                        id={`archive-group-${category.id}`}
                        data-anim="reveal"
                        className="mt-gutter-xs text-balance font-display text-display-md-mobile text-on-surface md:text-display-md"
                      >
                        {category.title}
                      </h2>
                    </div>
                    <p
                      data-anim="reveal"
                      className="hidden shrink-0 pb-1 font-label text-label-sm uppercase text-on-surface-variant sm:block"
                    >
                      {items.length} pieces
                    </p>
                  </header>
                )}

                <ProductGrid
                  products={items}
                  label={`${category.title} — ${items.length} pieces`}
                />
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
