import Media from '../ui/Media';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';

/** II. The Atelier — the making of the clothes, with supporting photography. */
export default function AtelierSection() {
  return (
    <section id="atelier" className="border-b border-outline-variant bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="grid grid-cols-4 items-start gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <span
              data-anim="reveal"
              className="block font-label text-label-lg uppercase text-secondary"
            >
              II. The Atelier
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-sm text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
            >
              Cut, Stitched and Signed at One Table
            </h2>
            <div className="mt-gutter-lg flex flex-col gap-gutter-md">
              <p
                data-anim="reveal"
                className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant"
              >
                There is no separate design room at SHAFAQ. Drawings, patterns
                and finished cloth share the same working surface, so decisions
                are made with the material in hand rather than on a screen.
              </p>
              <p
                data-anim="reveal"
                className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant"
              >
                Ties are cut on the bias, turned and pressed by hand. Denim is
                sewn in heavy thread with reinforced stress points, then checked
                stitch by stitch. Nothing leaves the table until it carries the
                house emblem.
              </p>
              <div data-anim="reveal" className="pt-gutter-sm">
                <ButtonLink to="/collections" variant="secondary" icon>
                  Browse the Archive
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
            <Media
              image={images.about.portrait}
              className="aspect-[4/5] w-full sm:aspect-[3/4]"
              placeholderLabel="Plate — Studio Portrait"
              priority
            />
            <p className="mt-gutter-sm font-label text-label-sm uppercase text-on-surface-variant">
              The hooded denim jacket, studio study
            </p>
          </div>
        </div>

        <div className="mt-section grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:mt-section-lg lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="lg:col-span-4 lg:col-start-2">
            <Media
              image={images.about.atelierDetail}
              className="aspect-[3/4] w-full"
              placeholderLabel="Plate — Embroidered Emblem"
            />
            <p className="mt-gutter-sm font-label text-label-sm uppercase text-on-surface-variant">
              Embroidering the sunburst emblem
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-7 lg:mt-24">
            <Media
              image={images.about.studio}
              className="aspect-[3/4] w-full"
              placeholderLabel="Plate — Trouser Study"
            />
            <p className="mt-gutter-sm font-label text-label-sm uppercase text-on-surface-variant">
              Wide-leg trouser, rear pocket study
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
