/** Section 2 — Brand Introduction on archival paper. */
export default function BrandIntro() {
  return (
    <section className="border-b border-outline-variant bg-paper-cream text-on-paper-cream">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="grid grid-cols-4 items-start gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <span
              data-anim="reveal"
              className="font-label text-label-lg uppercase text-earthy-brown"
            >
              I. The Label
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-sm text-balance font-headline text-headline-lg-mobile text-on-paper-cream md:text-headline-lg"
            >
              Crafted in the Quiet Hour
            </h2>
          </div>

          <div className="col-span-4 flex flex-col gap-gutter-lg md:col-span-5 lg:col-span-7 lg:col-start-6">
            <p
              data-anim="reveal"
              className="max-w-prose text-pretty font-body text-body-lg text-on-paper-cream"
            >
              SHAFAQ stands at the meeting point of traditional textile craft,
              vintage menswear silhouettes, and contemporary independent
              design. Every garment is conceived as an enduring object rather
              than a seasonal commodity.
            </p>
            <p
              data-anim="reveal"
              className="max-w-prose text-pretty font-body text-body-md text-earthy-brown"
            >
              From expressive illustrated neckwear to structured black denim
              finished with architectural contrast stitching, the house favors
              tactile weight, individual character, and unhurried construction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
