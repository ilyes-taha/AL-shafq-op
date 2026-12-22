import BackgroundMedia from '../ui/BackgroundMedia';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';

/** Section 1 — Asymmetric Editorial Hero. */
export default function HomeHero() {
  return (
    <BackgroundMedia
      image={images.home.hero.background}
      className="border-b border-outline-variant"
      overlayClassName="bg-obsidian-black/75"
      priority
    >
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-lg pb-gutter-md text-center">
          <div
            data-anim="hero-eyebrow"
            className="flex items-center justify-center gap-gutter-md"
          >
            <span className="font-label text-label-sm uppercase text-on-surface">
              Independent Fashion Archive
            </span>
            <span className="h-px w-12 bg-outline" aria-hidden="true" />
            <span
              lang="ar"
              dir="rtl"
              className="font-label text-label-sm text-on-surface"
            >
              شفق
            </span>
          </div>

          <h1
            data-anim="hero-title"
            className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
          >
            SHAFAQ — Before the Lights Fade
          </h1>

          <p
            data-anim="hero-copy"
            className="mx-auto max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
          >
            Artisanal neckties, heavyweight contrast-stitched denim jackets,
            and tailored trousers shaped by vintage archival sensibility and
            deliberate handwork.
          </p>

          <div
            data-anim="hero-actions"
            className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm"
          >
            <ButtonLink to="/collections" variant="primary" icon>
              View Collections
            </ButtonLink>
            <ButtonLink to="/about" variant="secondary">
              Read the Monograph
            </ButtonLink>
          </div>
        </div>
      </div>
    </BackgroundMedia>
  );
}
