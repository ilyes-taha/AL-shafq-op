import BackgroundMedia from '../ui/BackgroundMedia';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';

/** Closing invitation band for the About page. */
export default function AboutClosing() {
  return (
    <BackgroundMedia
      image={images.about.closing.background}
      className="border-b border-outline-variant"
      overlayClassName="bg-obsidian-black/80"
    >
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg text-center">
          <span
            data-anim="reveal"
            className="font-label text-label-sm uppercase text-secondary"
          >
            V. The Invitation
          </span>
          <h2
            data-anim="reveal"
            className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
          >
            Wear it slowly. Keep it for years.
          </h2>
          <p
            data-anim="reveal"
            className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
          >
            The current archive is open to browse — neckties, denim jackets and
            trousers, each catalogued by hand.
          </p>
          <div data-anim="reveal" className="pt-gutter-sm">
            <ButtonLink to="/collections" variant="primary" icon>
              Browse the Collections
            </ButtonLink>
          </div>
        </div>
      </div>
    </BackgroundMedia>
  );
}
