import React from 'react';
import Reveal from '../common/Reveal';
import ExperienceCard from './ExperienceCard';
import styles from './Timeline.module.css';

/** Vertical rail with one card per entry. */
export const Timeline = ({ items }) => {
  if (!items.length) {
    return (
      <p className={styles.empty}>
        No entries yet — add your roles in <code>src/data/experience.js</code>.
      </p>
    );
  }

  return (
    <ol className={styles.timeline}>
      {items.map((item, index) => (
        <Reveal as="li" key={item.id} className={styles.item} delay={index * 70}>
          <span className={styles.marker} aria-hidden="true" />
          <ExperienceCard item={item} />
        </Reveal>
      ))}
    </ol>
  );
};

export default Timeline;
