import { useEffect, useState } from 'react';

/**
 * Reports whether the page has scrolled past `threshold`.
 * Reads are batched into a single rAF callback so the passive scroll listener
 * never triggers layout work per event.
 */
export const useScroll = (threshold = 0) => {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      setIsScrolled(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return isScrolled;
};

export default useScroll;
