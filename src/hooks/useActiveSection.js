import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view so the navbar can highlight it.
 *
 * A single IntersectionObserver watches every section; the entry closest to the
 * top of the viewport wins. The negative top margin accounts for the sticky
 * navbar, and the negative bottom margin keeps the choice stable while a
 * smooth-scroll is in flight.
 */
export const useActiveSection = (sectionIds, { topOffset = 80 } = {}) => {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const visible = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visible.delete(entry.target.id);
          }
        });

        if (visible.size === 0) return;

        const [closestId] = [...visible.entries()].sort(
          (a, b) => Math.abs(a[1] - topOffset) - Math.abs(b[1] - topOffset)
        )[0];

        setActiveId(closestId);
      },
      {
        rootMargin: `-${topOffset}px 0px -55% 0px`,
        threshold: [0, 0.25],
      }
    );

    sections.forEach((section) => observer.observe(section));

    // At the very top of the page the first section is always the active one,
    // even if its heading has not crossed the observer margin yet.
    const onScroll = () => {
      if (window.scrollY < 8) setActiveId(sectionIds[0]);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds, topOffset]);

  return activeId;
};

export default useActiveSection;
