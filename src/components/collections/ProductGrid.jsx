import ProductCard from './ProductCard';

/**
 * Responsive editorial grid: two columns on phones, three on tablets and
 * four on laptop/desktop. Cards stay modest in size at every breakpoint,
 * and any number of products flows through without layout gaps.
 */
export default function ProductGrid({ products, label }) {
  if (!products.length) {
    return (
      <p className="border border-dashed border-outline-variant px-gutter-lg py-section text-center font-body text-body-md text-on-surface-variant">
        No pieces are catalogued in this category yet. New work is added to the
        archive as it leaves the atelier table.
      </p>
    );
  }

  return (
    <div
      role="list"
      aria-label={label}
      className="grid grid-cols-2 items-stretch gap-gutter-md sm:grid-cols-3 sm:gap-gutter-lg lg:grid-cols-4 lg:gap-gutter-xl"
    >
      {products.map((product, index) => (
        <div role="listitem" key={product.id} className="h-full">
          <ProductCard product={product} priority={index < 4} />
        </div>
      ))}
    </div>
  );
}
