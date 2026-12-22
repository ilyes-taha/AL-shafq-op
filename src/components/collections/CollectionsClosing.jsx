import BackgroundMedia from '../ui/BackgroundMedia';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';
import {
  parallaxBands,
  revealOnScroll,
} from '../../animations/gsapAnimations';
import { useGsapScope } from '../../hooks/useGsapScope';

/** Closing band for the Collections page. */
export default function CollectionsClosing() {
  const scopeRef = useGsapScope((root) => {
    revealOnScroll(root);
    parallaxBands(root);
  });

  return (
    <div ref={scopeRef}>
      <BackgroundMedia
        image={images.collections.closing.background}
        className="border-t border-outline-variant"
        overlayClassName="bg-obsidian-black/80"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg text-center">
            <span
              data-anim="reveal"
              className="font-label text-label-sm uppercase text-secondary"
            >
              IV. The Archive Continues
            </span>
            <h2
              data-anim="reveal"
              className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
            >
              Pieces enter the archive as they leave the table
            </h2>
            <p
              data-anim="reveal"
              className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
            >
              Neckties and denim are released in small runs, each catalogued by
              hand. To follow the work or enquire about a piece, read the
              atelier story.
            </p>
            <div data-anim="reveal" className="pt-gutter-sm">
              <ButtonLink to="/about" variant="secondary" icon>
                Read the Atelier Story
              </ButtonLink>
            </div>
          </div>
        </div>
      </BackgroundMedia>
    </div>
  );
}
