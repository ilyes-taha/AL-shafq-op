import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MOTION_OK } from '../animations/gsapAnimations';

/**
 * Scoped GSAP setup for a React component.
 *
 * - Creates a gsap.context scoped to the returned ref.
 * - Runs the setup only when the visitor has not asked for reduced motion.
 * - Reverts every tween, timeline, ScrollTrigger and matchMedia listener on
 *   unmount or dependency change, preventing duplicated animations.
 *
 * @param {(root: HTMLElement, gsapInstance: typeof gsap) => void} setup
 * @param {Array} deps
 * @returns {React.RefObject<HTMLElement>}
 */
export function useGsapScope(setup, deps = []) {
  const scopeRef = useRef(null);

  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return undefined;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(MOTION_OK, () => {
        setup(root, gsap);
      });
    }, root);

    return () => {
      media.revert();
      context.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}

export default useGsapScope;
