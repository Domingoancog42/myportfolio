import { useEffect } from 'react';
import Lenis from 'lenis';
import { setScroller } from '../utils/smoothScroll';

/**
 * Runs Lenis for the lifetime of the app.
 *
 * The point is not "scrolling but slower" — it is that the page decelerates on
 * a curve instead of stopping dead with the wheel. On a layout this typographic
 * that difference is most of what separates it from a document.
 *
 * Two cases opt out, both deliberately:
 *
 *   • Reduced motion. Hijacking the scroll is exactly the kind of motion the
 *     preference exists to switch off.
 *   • Coarse pointers. Touch platforms already apply their own momentum and
 *     rubber-banding; layering Lenis on top fights the OS and feels laggy.
 *
 * In both cases nothing is registered and the whole site falls back to native
 * scrolling, including `scrollToSection`.
 */
export const useSmoothScroll = () => {
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    const lenis = new Lenis({
      // ~1.1s to settle. Long enough to read as weight, short enough that a
      // deliberate scroll to the foot of the page does not feel like a fight.
      duration: 1.1,
      // Exponential ease-out: fast pickup, long tail.
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      // Let the OS handle touch even if a hybrid device reports a fine pointer.
      syncTouch: false,
    });

    setScroller(lenis);

    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
      setScroller(null);
    };
  }, []);
};

export default useSmoothScroll;
