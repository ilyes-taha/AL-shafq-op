import { Link } from 'react-router-dom';
import { footerNavigation, site } from '../../data/site';

/** Shared footer, faithful to the reference layout. */
export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-obsidian-black text-on-surface">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl">
        <div className="grid grid-cols-4 items-start gap-gutter-xl md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-gutter-sm md:col-span-2 lg:col-span-4">
            <span className="mb-gutter-xs font-label text-label-sm uppercase text-secondary">
              Archive
            </span>
            <span className="font-body text-body-md text-on-surface-variant">
              Neckties &amp; Denim
            </span>
            <span className="font-body text-body-md text-on-surface-variant">
              Brand Showcase &amp; Catalogue
            </span>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="col-span-2 flex flex-col gap-gutter-sm md:col-span-2 lg:col-span-3"
          >
            <span className="mb-gutter-xs font-label text-label-sm uppercase text-secondary">
              Navigation
            </span>
            {footerNavigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="w-fit font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-gutter-xl flex flex-col items-start justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-lg sm:flex-row sm:items-center">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {site.name} — {site.tagline}
          </span>
          <span className="font-label text-label-sm uppercase text-secondary">
            Editorial Archive
          </span>
        </div>
      </div>
    </footer>
  );
}
