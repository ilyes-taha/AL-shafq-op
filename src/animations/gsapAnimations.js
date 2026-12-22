import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once for the whole application.
gsap.registerPlugin(ScrollTrigger);

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Synchronous check for imperative code paths (e.g. programmatic scroll). */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EASE = 'power2.out';

const all = (root, selector) => Array.from(root.querySelectorAll(selector));

/**
 * Hero entrance: eyebrow, headline, copy and actions rise in sequence.
 * Restrained distances and a single easing curve keep it editorial.
 */
export function heroEntrance(root) {
  const eyebrow = root.querySelector('[data-anim="hero-eyebrow"]');
  const title = root.querySelector('[data-anim="hero-title"]');
  const copy = root.querySelector('[data-anim="hero-copy"]');
  const actions = root.querySelector('[data-anim="hero-actions"]');
  const meta = root.querySelector('[data-anim="hero-meta"]');

  const targets = [eyebrow, title, copy, actions, meta].filter(Boolean);
  if (!targets.length) return null;

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out', duration: 1 },
    delay: 0.1,
  });

  if (eyebrow) tl.from(eyebrow, { y: 16, autoAlpha: 0, duration: 0.7 });
  if (title) tl.from(title, { y: 26, autoAlpha: 0 }, '-=0.45');
  if (copy) tl.from(copy, { y: 22, autoAlpha: 0 }, '-=0.6');
  if (actions) tl.from(actions, { y: 18, autoAlpha: 0 }, '-=0.65');
  if (meta) tl.from(meta, { y: 14, autoAlpha: 0 }, '-=0.6');

  return tl;
}

/** Fade-and-rise for headings, paragraphs and small groups. */
export function revealOnScroll(root, selector = '[data-anim="reveal"]') {
  all(root, selector).forEach((el) => {
    gsap.from(el, {
      y: 26,
      autoAlpha: 0,
      duration: 0.9,
      ease: EASE,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

/**
 * Image reveal. The frame keeps its ratio; only the inner layer moves,
 * so nothing shifts the layout while the photograph fades in.
 */
export function imageReveals(root) {
  all(root, '[data-anim="media"]').forEach((frame) => {
    const inner = frame.querySelector('[data-anim="media-inner"]') || frame;

    gsap.fromTo(
      inner,
      { scale: 1.06, autoAlpha: 0.45 },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 1.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: frame,
          start: 'top 92%',
          once: true,
        },
      },
    );
  });
}

/** Staggered gallery appearance, batched for large catalogues. */
export function staggerCards(root, selector = '[data-anim="card"]') {
  const cards = all(root, selector);
  if (!cards.length) return;

  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.from(batch, {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.055,
        ease: EASE,
        overwrite: true,
      }),
  });
}

/** Slow background drift for full-bleed editorial bands. */
export function parallaxBands(root) {
  all(root, '[data-anim="parallax"]').forEach((layer) => {
    const section = layer.closest('section') || layer.parentElement;

    gsap.fromTo(
      layer,
      { yPercent: -3 },
      {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}

/** Subtle horizontal rule draw for section dividers that opt in. */
export function drawRules(root) {
  all(root, '[data-anim="rule"]').forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: { trigger: rule, start: 'top 95%', once: true },
    });
  });
}

/**
 * Compose the standard scroll choreography for a page.
 * Each animation is created inside the caller's GSAP context / matchMedia,
 * so cleanup happens automatically on unmount.
 */
export function pageChoreography(root) {
  revealOnScroll(root);
  imageReveals(root);
  staggerCards(root);
  parallaxBands(root);
  drawRules(root);
}

export { gsap, ScrollTrigger };
