import React, { useEffect, useRef } from 'react';
import { profile } from '../../data/profile';
import styles from './Spine.module.css';

/**
 * The left margin of the book: the name set vertically along the gutter, a
 * reading-progress rule, and the year.
 *
 * Progress is written straight to a CSS custom property from the rAF callback
 * rather than held in state. A scroll-linked `setState` would re-render this
 * subtree — and everything React decides to reconcile with it — on every frame
 * of every scroll, to move one line by a few pixels. Writing the variable
 * touches one element and stays off the React path entirely.
 *
 * Decorative: the same information is available from the section index and the
 * headings themselves, so it is hidden from assistive tech.
 */
export const Spine = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    const element = progressRef.current;
    if (!element) return undefined;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      // A page shorter than the viewport has nothing to report; showing a full
      // rule there would claim the visitor had read to the end.
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      element.style.setProperty('--progress', ratio.toFixed(4));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.spine} aria-hidden="true">
      <span className={styles.name}>{profile.name}</span>

      <span className={styles.track} ref={progressRef}>
        <span className={styles.fill} />
      </span>

      <span className={styles.year}>{profile.editionYear}</span>
    </div>
  );
};

export default Spine;
