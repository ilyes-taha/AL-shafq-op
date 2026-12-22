import Media from '../ui/Media';

const TYPE_LABEL = {
  ties: 'Necktie',
  jackets: 'Jacket',
  pants: 'Trouser',
};

/**
 * Catalogue card. Purely informational — SHAFAQ is a brand showcase, not a
 * shop, so cards deliberately carry no price or cart controls.
 */
export default function ProductCard({ product, priority = false }) {
  return (
    <article
      data-anim="card"
      className="group flex h-full flex-col overflow-hidden border border-outline-variant bg-surface-container-low transition-colors duration-state-change hover:border-secondary"
    >
      <Media
        image={product.image}
        className="aspect-[4/5] w-full"
        placeholderLabel="SHAFAQ Archive"
        priority={priority}
      />

      <div className="flex flex-1 flex-col gap-gutter-xs p-gutter-sm sm:p-gutter-md md:p-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-secondary">
            {product.archiveNo}
          </span>
          <span className="hidden font-label text-[10px] uppercase leading-[15px] tracking-[0.2em] text-on-surface-variant/70 sm:inline">
            {TYPE_LABEL[product.category]}
          </span>
        </div>

        <h3 className="text-balance font-title text-title-md text-on-surface transition-colors duration-state-change group-hover:text-secondary md:text-title-lg">
          {product.name}
        </h3>

        <p className="hidden text-pretty font-body text-[15px] leading-[24px] text-on-surface-variant sm:block sm:text-body-md">
          {product.description}
        </p>

        <div className="mt-auto pt-gutter-sm sm:pt-gutter-md">
          <p className="border-t border-outline-variant/70 pt-gutter-sm font-label text-[10px] uppercase leading-[16px] tracking-[0.14em] text-on-surface-variant sm:text-label-sm sm:tracking-[0.09em]">
            {product.material}
          </p>
        </div>
      </div>
    </article>
  );
}
