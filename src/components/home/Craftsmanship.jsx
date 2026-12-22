import BackgroundMedia from '../ui/BackgroundMedia';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';

/** Section 4 — Craftsmanship editorial story over the atelier photograph. */
export default function Craftsmanship() {
  return (
    <BackgroundMedia
      image={images.home.craftsmanship.background}
      className="border-b border-outline-variant"
      overlayClassName="bg-obsidian-black/75"
    >
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg text-center">
          <span
            data-anim="reveal"
            className="font-label text-label-sm uppercase text-on-surface"
          >
            III. Craftsmanship
          </span>
          <h2
            data-anim="reveal"
            className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
          >
            Every Thread Placed by Hand and Machine
          </h2>
          <p
            data-anim="reveal"
            className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
          >
            The SHAFAQ sunburst emblem is stitched directly into patterned silk
            and jacquard weaves — anchoring each necktie in tangible atelier
            craft before it ever leaves the table.
          </p>
          <div data-anim="reveal" className="pt-gutter-sm">
            <ButtonLink to="/about" variant="secondary" icon>
              Explore Atelier Story
            </ButtonLink>
          </div>
        </div>
      </div>
    </BackgroundMedia>
  );
}
