import { brand, hasImage } from '../../data/images';
import { revealOnScroll } from '../../animations/gsapAnimations';
import { useGsapScope } from '../../hooks/useGsapScope';

/**
 * Section 5 — Brand Signature Moment.
 * Rendered after the footer on the Home route, matching the reference export.
 */
export default function BrandSignature() {
  const scopeRef = useGsapScope((root) => {
    revealOnScroll(root);
  });

  return (
    <section
      ref={scopeRef}
      className="border-b border-outline-variant bg-paper-cream text-on-paper-cream"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-gutter-lg px-gutter-lg py-section text-center md:px-gutter-xl md:py-section-lg">
        {hasImage(brand.emblemMaroon) && (
          <img
            data-anim="reveal"
            src={brand.emblemMaroon.src}
            alt="SHAFAQ Maroon Sunburst Emblem"
            width="1600"
            height="756"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="h-auto w-48 object-contain md:w-64"
          />
        )}
        <p
          data-anim="reveal"
          className="text-balance font-headline text-headline-md text-on-paper-cream"
        >
          SHAFAQ — <span lang="ar" dir="rtl">شفق</span>
        </p>
        <p
          data-anim="reveal"
          className="font-label text-label-lg uppercase text-earthy-brown"
        >
          shine
        </p>
      </div>
    </section>
  );
}
