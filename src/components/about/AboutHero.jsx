import BackgroundMedia from '../ui/BackgroundMedia';
import ButtonLink from '../ui/ButtonLink';
import { images } from '../../data/images';

/** About hero — the monograph's opening statement. */
export default function AboutHero() {
  return (
    <BackgroundMedia
      image={images.about.hero.background}
      className="border-b border-outline-variant"
      overlayClassName="bg-obsidian-black/80"
      priority
    >
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="flex max-w-3xl flex-col items-start gap-gutter-lg">
          <div
            data-anim="hero-eyebrow"
            className="flex items-center gap-gutter-md"
          >
            <span className="font-label text-label-sm uppercase text-on-surface">
              The Monograph
            </span>
            <span className="h-px w-12 bg-outline" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-secondary">
              Atelier Notes
            </span>
          </div>

          <h1
            data-anim="hero-title"
            className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
          >
            Before the Lights Fade
          </h1>

          <p
            data-anim="hero-copy"
            className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
          >
            SHAFAQ — <span lang="ar" dir="rtl">شفق</span> — is an independent
            fashion archive devoted to vintage-inspired neckties and
            contrast-stitched denim, made slowly and meant to be kept.
          </p>

          <div
            data-anim="hero-actions"
            className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm"
          >
            <ButtonLink to="/collections" variant="primary" icon>
              View the Collections
            </ButtonLink>
            <ButtonLink href="#atelier" variant="secondary">
              Inside the Atelier
            </ButtonLink>
          </div>
        </div>
      </div>
    </BackgroundMedia>
  );
}
