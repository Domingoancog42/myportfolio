import React from 'react';
import Icon from '../common/Icon';
import SkillCard from './SkillCard';
import styles from './SkillCategory.module.css';

/** One skill group rendered as a card with a titled list of skills. */
export const SkillCategory = ({ category }) => (
  <article className={styles.card}>
    <header className={styles.header}>
      <span className={styles.icon} aria-hidden="true">
        <Icon name={category.icon} size={17} />
      </span>
      <div>
        <h3 className={styles.title}>{category.title}</h3>
        <p className={styles.description}>{category.description}</p>
      </div>
    </header>

    <ul className={styles.list}>
      {category.skills.map((skill) => (
        <SkillCard key={skill.name} {...skill} />
      ))}
    </ul>
  </article>
);

export default SkillCategory;
