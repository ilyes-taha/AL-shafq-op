import { prefersReducedMotion } from '../animations/gsapAnimations';

/** Height of the sticky header plus breathing room (matches html scroll-padding-top). */
export const STICKY_OFFSET = 112;

/**
 * Instantly jump the window to a position, bypassing the global
 * `scroll-behavior: smooth` rule. Used for route changes and reduced motion.
 */
export function jumpTo(top = 0) {
  const root = document.documentElement;
  const target = Math.max(0, top);
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';

  // 'instant' requests an immediate jump; the direct scrollTop assignment is
  // what reliably cancels a smooth-scroll animation still in flight.
  try {
    window.scrollTo({ top: target, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, target);
  }
  root.scrollTop = target;

  root.style.scrollBehavior = previous;
}

/**
 * Hold the window at a landing position for a short moment after an SPA
 * navigation. A smooth scroll started on the previous page can keep running
 * in the same document; this resets any drift. The hold ends immediately on
 * real user input (wheel, touch, pointer, key) and stops on its own.
 */
export function holdScroll(top = 0, duration = 1000) {
  const start = performance.now();
  let raf = 0;
  let stopped = false;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', stop);
  };

  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('pointerdown', stop, { passive: true });
  window.addEventListener('keydown', stop);

  const step = () => {
    if (stopped) return;
    if (Math.abs(window.scrollY - top) > 0.5) {
      document.documentElement.scrollTop = top;
    }
    if (performance.now() - start < duration) raf = requestAnimationFrame(step);
    else stop();
  };
  raf = requestAnimationFrame(step);

  return stop;
}

/** Smoothly scroll an element into view, respecting reduced-motion settings. */
export function scrollToElement(element, offset = STICKY_OFFSET) {
  if (!element) return;
  if (prefersReducedMotion()) {
    jumpTo(element.getBoundingClientRect().top + window.scrollY - offset);
    return;
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
