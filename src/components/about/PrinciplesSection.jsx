const PRINCIPLES = [
  {
    index: '01',
    title: 'Weight before speed',
    body: 'Cloth is chosen for how it feels in the hand and how it will age, not for how quickly it can be finished.',
  },
  {
    index: '02',
    title: 'Stitch as signature',
    body: 'Contrast topstitching is a drawing in thread. It should be deliberate, visible and exact.',
  },
  {
    index: '03',
    title: 'Small runs, kept long',
    body: 'Pieces are made in limited numbers. When a run is gone, we do not rush to repeat it.',
  },
  {
    index: '04',
    title: 'A mark that means something',
    body: 'The sunburst emblem is stitched into the cloth — a small guarantee of the hand behind it.',
  },
];

/** III. Principles — the four ideas that guide every piece. */
export default function PrinciplesSection() {
  return (
    <section className="border-b border-outline-variant bg-paper-cream text-on-paper-cream">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section md:px-gutter-xl md:py-section-lg">
        <div className="grid grid-cols-4 items-start gap-gutter-lg md:grid-cols-8 lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <span
              data-anim="reveal"
              className="block font-label text-label-lg uppercase text-earthy-brown"
            >
              III. Principles
            </span>
            <h2
              data-anim="reveal"
              className="mt-gutter-sm text-balance font-headline text-headline-lg-mobile text-on-paper-cream md:text-headline-lg"
            >
              What We Keep
            </h2>
            <p
              data-anim="reveal"
              className="mt-gutter-md max-w-prose text-pretty font-body text-body-md text-earthy-brown"
            >
              Four working rules, pinned above the atelier table and applied to
              every necktie, jacket and trouser that carries the name.
            </p>
          </div>

          <ul className="col-span-4 grid grid-cols-1 gap-x-gutter-xl gap-y-gutter-xl md:col-span-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {PRINCIPLES.map((principle) => (
              <li
                key={principle.index}
                data-anim="card"
                className="border-t border-on-paper-cream/25 pt-gutter-md"
              >
                <span className="block font-label text-label-sm uppercase text-earthy-brown">
                  {principle.index}
                </span>
                <h3 className="mt-gutter-xs font-title text-title-lg text-on-paper-cream">
                  {principle.title}
                </h3>
                <p className="mt-gutter-sm text-pretty font-body text-body-md text-earthy-brown">
                  {principle.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
