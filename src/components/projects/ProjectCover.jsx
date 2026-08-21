import React from 'react';
import styles from './ProjectCover.module.css';

/**
 * Fallback plate for projects without a screenshot.
 *
 * Set as a specimen card rather than a mock terminal: the project's initial at
 * display size, its slug as a catalogue line, and a hairline cross. Purely
 * presentational, so a real image can be dropped into `project.image` later
 * without touching any layout.
 */
export const ProjectCover = ({ project }) => (
  <div className={styles.cover} aria-hidden="true">
    <span className={styles.cross} />
    <span className={styles.initial}>{project.title.trim().charAt(0)}</span>
    <span className={styles.slug}>{project.id}</span>
  </div>
);

export default ProjectCover;
