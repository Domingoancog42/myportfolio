import React from 'react';
import ContourField from './ContourField';
import styles from './Backdrop.module.css';

/**
 * The fixed ground layer, composed of three passes that read as one surface:
 *
 *   contour  — the animated elevation map (ContourField)
 *   wash     — a soft radial lift behind the masthead, so the top of the page
 *              is a shade brighter than the foot of it
 *   grain    — paper tooth. Without it the flat fills read as screen-flat;
 *              with it they read as stock.
 *
 * Entirely decorative: aria-hidden, inert to the pointer, and pinned beneath
 * the content stacking context (see globals.css).
 */
export const Backdrop = () => (
  <div className={styles.backdrop} aria-hidden="true">
    <span className={styles.wash} />
    <ContourField />
    <span className={styles.grain} />
  </div>
);

export default Backdrop;
