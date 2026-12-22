import Media from '../ui/Media';
import { images } from '../../data/images';

const MATERIALS = [
  ['Ties', 'Illustrated silk & jacquard'],
  ['Jackets & trousers', '13 oz rigid black denim'],
  ['Seams', 'Cotton-core topstitch thread'],
  ['Tie tips', 'Hand-rolled silk edges'],
];

/** IV. Materials — cloth, thread and weight. */
export default function MaterialsSection() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="grid grid-cols-4 items-center gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <Media
              image={images.about.materials}
              className="aspect-[4/3] w-full"
              placeholderLabel="Plate — Denim Study"
            />
            <p className="mt-gutter-sm font-label text-label-sm uppercase text-on-surface-variant">
              The hooded jacket and wide-leg trouser in 13 oz denim
            </p>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <span
              data-anim="reveal"
              className="block font-label text-label-lg uppercase text-secondary"
            >
              IV. Materials
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-sm text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
            >
              Weight you can feel before you see it
            </h2>
            <p
              data-anim="reveal"
              className="mt-gutter-md max-w-prose text-pretty font-body text-body-md text-on-surface-variant"
            >
              A short list of what the archive is built from. Every material is
              chosen for hand, drape and how it will look after years of wear.
            </p>

            <dl className="mt-gutter-lg border-t border-outline-variant">
              {MATERIALS.map(([term, detail]) => (
                <div
                  key={term}
                  data-anim="reveal"
                  className="flex items-baseline justify-between gap-gutter-md border-b border-outline-variant py-gutter-sm"
                >
                  <dt className="font-body text-body-md text-on-surface">
                    {term}
                  </dt>
                  <dd className="text-right font-label text-label-sm uppercase text-secondary">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
