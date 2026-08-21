import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/helpers';

/**
 * Reveals an element the first time it enters the viewport.
 * Returns a ref to attach and a boolean for the visible class.
 * Elements are shown immediately when motion is reduced or the API is missing.
 */
/**
 * The bottom margin holds the reveal back until an element is properly in
 * view rather than firing the moment its first pixel crosses the fold. It is
 * kept small (-4%) on purpose: anything larger leaves elements that are
 * already on screen at load sitting invisible below the fold line, waiting for
 * a scroll that may never come — which is what a visitor reads as a broken
 * page, not a subtle animation.
 */
const DEFAULT_ROOT_MARGIN = '0px 0px -4% 0px';

export const useReveal = ({ threshold = 0.15, rootMargin = DEFAULT_ROOT_MARGIN } = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (isVisible) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry], instance) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        instance.disconnect();
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return { ref, isVisible };
};

export default useReveal;
