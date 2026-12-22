import ButtonLink from '../components/ui/ButtonLink';

export default function NotFound() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="flex max-w-2xl flex-col items-start gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-on-surface">
              404
            </span>
            <span className="h-px w-12 bg-outline" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-secondary">
              Nothing in the archive
            </span>
          </div>
          <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
            This page has faded.
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
            The address you followed is not part of the SHAFAQ archive. The
            collections and the monograph are still here.
          </p>
          <div className="flex flex-wrap gap-gutter-md">
            <ButtonLink to="/" variant="primary" icon>
              Return Home
            </ButtonLink>
            <ButtonLink to="/collections" variant="secondary">
              View Collections
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
