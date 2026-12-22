import { privacyPolicy } from '../data/privacyPolicy';
import { site } from '../data/site';
import {
  heroEntrance,
  revealOnScroll,
} from '../animations/gsapAnimations';
import { useGsapScope } from '../hooks/useGsapScope';
import Icon from '../components/ui/Icon';

const pad = (value) => String(value).padStart(2, '0');

export default function PrivacyPolicy() {
  const scopeRef = useGsapScope((root) => {
    heroEntrance(root);
    revealOnScroll(root);
  });

  const { intro, sections } = privacyPolicy;

  return (
    <div ref={scopeRef}>
      {/* Page hero */}
      <section className="border-b border-outline-variant bg-surface text-on-surface">
        <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
          <div className="flex max-w-3xl flex-col items-start gap-gutter-md">
            <div
              data-anim="hero-eyebrow"
              className="flex items-center gap-gutter-md"
            >
              <span className="font-label text-label-sm uppercase text-on-surface">
                Legal
              </span>
              <span className="h-px w-12 bg-outline" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-secondary">
                Privacy
              </span>
            </div>

            <h1
              data-anim="hero-title"
              className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
            >
              Privacy Policy
            </h1>

            <p
              data-anim="hero-copy"
              className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
            >
              {intro}
            </p>

            <p
              data-anim="hero-meta"
              className="font-label text-label-sm uppercase text-secondary"
            >
              Last updated — {site.privacyUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Policy document on archival paper */}
      <div className="bg-paper-cream text-on-paper-cream">
        <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
          <div className="grid grid-cols-4 gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <p className="font-label text-label-sm uppercase text-earthy-brown">
                  On this page
                </p>
                <nav
                  aria-label="Privacy policy sections"
                  className="mt-gutter-md flex flex-col gap-gutter-sm border-l border-on-paper-cream/15 pl-gutter-md"
                >
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-gutter-sm font-body text-body-md text-earthy-brown transition-colors duration-state-change hover:text-on-paper-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-brown"
                    >
                      <span className="font-label text-[11px] leading-none text-earthy-brown/70">
                        {pad(index + 1)}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-gutter-lg border-t border-on-paper-cream/15 pt-gutter-md">
                  <p className="font-label text-label-sm uppercase text-earthy-brown">
                    Contact
                  </p>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="mt-gutter-xs inline-block break-all font-body text-body-md text-on-paper-cream underline decoration-secondary underline-offset-4 transition-colors duration-state-change hover:text-earthy-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-brown"
                  >
                    {site.contactEmail}
                  </a>
                </div>
              </div>
            </aside>

            <article className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
              {/* Compact section index for tablet and mobile */}
              <details className="mb-section border border-on-paper-cream/20 bg-archival-parchment/50 lg:hidden">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm font-label text-label-lg uppercase text-earthy-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-brown">
                  On this page
                  <Icon name="arrow_forward" className="rotate-90 text-[18px]" />
                </summary>
                <nav
                  aria-label="Privacy policy sections (mobile)"
                  className="flex flex-col gap-gutter-sm border-t border-on-paper-cream/15 px-gutter-md py-gutter-md"
                >
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-baseline gap-gutter-sm py-1 font-body text-body-md text-earthy-brown hover:text-on-paper-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-brown"
                    >
                      <span className="font-label text-[11px] leading-none text-earthy-brown/70">
                        {pad(index + 1)}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>
              </details>

              <div className="flex flex-col gap-section">
                {sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                  >
                    <div data-anim="reveal">
                      <span className="block font-label text-label-sm uppercase text-earthy-brown">
                        {pad(index + 1)}
                      </span>
                      <h2
                        id={`${section.id}-title`}
                        className="mt-gutter-xs text-balance font-headline text-headline-lg-mobile text-on-paper-cream md:text-headline-lg"
                      >
                        {section.title}
                      </h2>
                    </div>

                    <div className="mt-gutter-md flex flex-col gap-gutter-md">
                      {section.paragraphs?.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 32)}
                          data-anim="reveal"
                          className="max-w-prose text-pretty font-body text-body-lg text-on-paper-cream"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {section.list && (
                        <ul
                          data-anim="reveal"
                          className="flex max-w-prose flex-col gap-gutter-sm border-l-2 border-earthy-brown/30 pl-gutter-md"
                        >
                          {section.list.map((item) => (
                            <li
                              key={item.slice(0, 32)}
                              className="text-pretty font-body text-body-md text-earthy-brown"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.id === 'contact' && (
                        <div
                          data-anim="reveal"
                          className="flex flex-wrap items-center gap-gutter-md"
                        >
                          <a
                            href={`mailto:${site.contactEmail}`}
                            className="inline-flex min-h-[44px] items-center gap-gutter-sm rounded-sm border border-earthy-brown/40 px-gutter-xl py-gutter-md font-label text-label-lg uppercase text-on-paper-cream transition-colors duration-state-change hover:bg-earthy-brown hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-brown"
                          >
                            <span>{site.contactEmail}</span>
                            <Icon name="arrow_outward" />
                          </a>
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              <div
                data-anim="reveal"
                className="mt-section flex flex-col gap-gutter-sm border-t border-on-paper-cream/20 pt-gutter-lg"
              >
                <p className="font-label text-label-sm uppercase text-earthy-brown">
                  Summary
                </p>
                <p className="max-w-prose text-pretty font-body text-body-md text-on-paper-cream">
                  SHAFAQ is a catalogue, not a shop. No accounts, no carts, no
                  tracking for advertising — only the messages you choose to
                  send and the basic technical data any website needs.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
