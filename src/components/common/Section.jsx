import React, { createContext } from 'react';
import { cx } from '../../utils/helpers';
import Container from './Container';
import styles from './Section.module.css';

/**
 * The id of the section currently being rendered.
 *
 * SectionTitle needs it to look up its folio number and index label, and
 * threading a `sectionId` prop through every call site would mean the same
 * value written twice per section — with nothing to stop the two drifting
 * apart. Section already knows its id; this just makes it available to the
 * header without ceremony.
 */
export const SectionContext = createContext(null);

/**
 * Page section shell: anchor target, vertical rhythm, the shared container,
 * and an optional tinted ground.
 *
 * `tinted` washes over the contour field rather than hiding it — alternating
 * it down the page is what gives the sections their rhythm without ever fully
 * covering the backdrop.
 */
export const Section = ({ id, tinted = false, className, children }) => (
  <SectionContext.Provider value={id}>
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(styles.section, tinted && styles.tinted, className)}
    >
      <Container className={styles.content}>{children}</Container>
    </section>
  </SectionContext.Provider>
);

export default Section;
