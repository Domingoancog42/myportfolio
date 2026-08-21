import React from 'react';
import useScroll from '../../hooks/useScroll';
import { SCROLL_TOP_THRESHOLD } from '../../utils/constants';
import { cx, prefersReducedMotion } from '../../utils/helpers';
import { getScroller } from '../../utils/smoothScroll';
import Icon from './Icon';
import styles from './ScrollToTop.module.css';

/** Back-to-top control, revealed once the visitor is well down the page. */
export const ScrollToTop = () => {
  const isVisible = useScroll(SCROLL_TOP_THRESHOLD);

  const handleClick = () => {
    // Lenis owns the scroll position while it is running, so a native
    // `window.scrollTo` here would be undone on its next frame.
    const scroller = getScroller();

    if (scroller) {
      scroller.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  return (
    <button
      type="button"
      className={cx(styles.button, 'tap-target', isVisible && styles.visible)}
      onClick={handleClick}
      aria-label="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={isVisible ? undefined : 'true'}
    >
      <Icon name="arrowUp" size={16} />
    </button>
  );
};

export default ScrollToTop;
