import { categories, getCategoryCount } from '../../data/products';
import cx from '../../utils/cx';

const pad = (value) => String(value).padStart(2, '0');

/**
 * Sticky category filter. Buttons update the catalogue filter and the URL
 * hash (#ties, #jackets, #pants) so any category is directly linkable.
 */
export default function CategoryNav({ activeCategory, onSelect }) {
  return (
    <div className="sticky top-20 z-30 border-b border-outline-variant bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90">
      <div className="mx-auto max-w-7xl px-gutter-lg md:px-gutter-xl">
        <nav
          aria-label="Collection categories"
          className="no-scrollbar -mx-gutter-lg flex items-center gap-gutter-lg overflow-x-auto px-gutter-lg md:mx-0 md:gap-gutter-xl md:px-0"
        >
          {categories.map((category) => {
            const selected = activeCategory === category.id;
            const count = getCategoryCount(category.id);

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelect(category.id)}
                aria-pressed={selected}
                className={cx(
                  'relative -mb-px inline-flex min-h-[52px] shrink-0 items-center gap-gutter-sm border-b-2 pb-[2px] font-label text-label-lg uppercase transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                  selected
                    ? 'border-secondary text-on-surface'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface',
                )}
              >
                <span>{category.label}</span>
                <span
                  className={cx(
                    'font-label text-[11px] leading-none tracking-[0.08em]',
                    selected ? 'text-secondary' : 'text-on-surface-variant/70',
                  )}
                >
                  {pad(count)}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
