import React from 'react';
import useReveal from '../../hooks/useReveal';
import { cx } from '../../utils/helpers';

/**
 * Reveals its children the first time they intersect the viewport.
 *
 * `variant` picks one of the treatments defined in styles/animations.css:
 *
 *   'rise' — the default. A short lift and fade, for blocks and cards.
 *   'mask' — uncovers the line from the baseline up, for display type.
 *   'rule' — draws a hairline out from its left edge.
 *   'fade' — opacity only, for things that are already in position.
 *
 * `delay` staggers items in a list. Everything falls back to "already visible"
 * when the visitor prefers reduced motion — see useReveal and animations.css.
 */
export const Reveal = ({
  as: Tag = 'div',
  variant = 'rise',
  delay = 0,
  className,
  style,
  children,
  ...rest
}) => {
  const { ref, isVisible } = useReveal();

  /*
   * The mask variant needs two elements, and the reason is not stylistic.
   *
   * The obvious implementation — clip the observed element itself to zero
   * height and un-clip it on intersect — deadlocks. IntersectionObserver
   * reports no intersection for a target clipped to zero area, so the observer
   * that is meant to reveal the element never fires, and it stays hidden
   * forever. The element is in the viewport, occupying layout space, and
   * permanently invisible.
   *
   * So the observed element stays unclipped and only sets `overflow: hidden`
   * (which clips descendants, not itself), and an inner element does the
   * travelling. The observer always sees a full-size target.
   */
  const content =
    variant === 'mask' ? <span className="reveal-ink">{children}</span> : children;

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={cx('reveal', isVisible && 'is-visible', className)}
      style={delay ? { ...style, '--reveal-delay': `${delay}ms` } : style}
      {...rest}
    >
      {content}
    </Tag>
  );
};

export default Reveal;
