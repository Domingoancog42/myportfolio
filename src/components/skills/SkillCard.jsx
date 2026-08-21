import React from 'react';
import styles from './SkillCard.module.css';

/** Filled segments per level — keep in sync with the levels used in data/skills.js. */
const LEVEL_STEPS = {
  Comfortable: 3,
  'Working knowledge': 2,
  Learning: 1,
};

/** A single skill row: name, optional note, and a compact proficiency meter. */
export const SkillCard = ({ name, level, note }) => {
  const steps = LEVEL_STEPS[level] ?? 1;

  return (
    <li className={styles.skill}>
      <div className={styles.text}>
        <span className={styles.name}>{name}</span>
        {note ? <span className={styles.note}>{note}</span> : null}
      </div>

      <span className={styles.meter} role="img" aria-label={`${level}`} title={level}>
        {[1, 2, 3].map((step) => (
          <span key={step} className={step <= steps ? styles.stepFilled : styles.step} />
        ))}
      </span>
    </li>
  );
};

export default SkillCard;
