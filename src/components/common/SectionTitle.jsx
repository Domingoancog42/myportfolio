import React from 'react';
import { cx } from '../../utils/helpers';
import Reveal from './Reveal';
import styles from './SectionTitle.module.css';

/**
 * The head of a section, set as a running head over a rule:
 *
 *     01 ──────────────────────────────────────────── PROFILE
 *
 *     How I work and              A short introduction to the
 *     what I care about           principles behind my code.
 *
 * The folio and the index label are read from PAGE_INDEX via the section's own
 * id, so the number printed here can never disagree with the one on the index
 * rail. `eyebrow` overrides the index label where a section wants a different
 * running head; leave it off and the index wins.
 */
export const SectionTitle = ({ id, title, description, className }) => (
  <header className={cx(styles.header, className)}>
    <div className={styles.body}>
      <Reveal as="div" variant="mask" className={styles.titleWrap}>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal as="p" delay={120} className={styles.description}>
          {description}
        </Reveal>
      ) : null}
    </div>
  </header>
);

export default SectionTitle;
