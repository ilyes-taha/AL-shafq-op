/** I. Origin — the brand's founding idea, on archival paper. */
export default function OriginSection() {
  return (
    <section className="border-b border-outline-variant bg-paper-cream text-on-paper-cream">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="grid grid-cols-4 items-start gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <span
              data-anim="reveal"
              className="block font-label text-label-lg uppercase text-earthy-brown"
            >
              I. Origin
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-sm text-balance font-headline text-headline-lg-mobile text-on-paper-cream md:text-headline-lg"
            >
              An archive kept by hand
            </h2>
          </div>

          <div className="col-span-4 flex flex-col gap-gutter-lg md:col-span-5 lg:col-span-7 lg:col-start-6">
            <p
              data-anim="reveal"
              className="max-w-prose text-pretty font-body text-body-lg text-on-paper-cream"
            >
              SHAFAQ began with a simple observation: the clothes that stay
              with us are rarely the loudest ones. A necktie with a story
              woven into it, a denim jacket that holds its shape, a pair of
              trousers cut to fall just so — these are objects that ask to be
              kept.
            </p>
            <p
              data-anim="reveal"
              className="max-w-prose text-pretty font-body text-body-md text-earthy-brown"
            >
              Taking its name from the afterglow that lingers when the sun has
              gone, the house works slowly. Prints are drawn and redrawn,
              denim is weighed and stitched, and every piece is finished at
              the same table where it was first imagined.
            </p>

            <blockquote
              data-anim="reveal"
              className="mt-gutter-sm border-l-2 border-earthy-brown/40 pl-gutter-md"
            >
              <p className="text-balance font-headline text-headline-md text-on-paper-cream">
                <span lang="ar" dir="rtl">شفق</span> — the light that remains
                after sunset.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
