import React from 'react';
import { PAGE_INDEX } from '../../utils/constants';
import { cx, scrollToSection } from '../../utils/helpers';
import styles from './IndexRail.module.css';

/**
 * The right gutter: the page index as a column of folio numbers, each with a
 * tick that lengthens when its section is in view.
 *
 * It is real navigation, not a decorative progress dot column, so it is a
 * labelled <nav> with links rather than an aria-hidden ornament — the ticks
 * are the only part hidden from assistive tech. The full section name appears
 * on hover and focus; at rest only the folio prints, which is what keeps the
 * gutter quiet enough to leave on screen the whole time.
 */
export const IndexRail = ({ activeSection }) => (
  <nav className={styles.rail} aria-label="Section index">
    <ul className={styles.list}>
      {PAGE_INDEX.map((entry) => {
        const isActive = activeSection === entry.id;

        return (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cx(styles.item, isActive && styles.active)}
              aria-current={isActive ? 'true' : undefined}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(entry.id);
              }}
            >
              <span className={styles.folio}>{entry.folio}</span>
              <span className={styles.tick} aria-hidden="true" />
              <span className={styles.label}>{entry.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </nav>
);

export default IndexRail;
