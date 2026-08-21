import React from 'react';
import { cx } from '../../utils/helpers';
import styles from './ProjectFilter.module.css';

/**
 * Category filter. Buttons use aria-pressed rather than a tablist, because the
 * grid below is filtered in place rather than swapped for a panel.
 */
export const ProjectFilter = ({ categories, activeCategory, onChange, counts }) => (
  <div className={styles.filter} role="group" aria-label="Filter projects by category">
    {categories.map((category) => {
      const count = counts[category.id] ?? 0;
      const isActive = category.id === activeCategory;

      return (
        <button
          key={category.id}
          type="button"
          className={cx(styles.button, 'tap-target', isActive && styles.active)}
          aria-pressed={isActive}
          disabled={count === 0}
          onClick={() => onChange(category.id)}
        >
          {category.label}
          <span className={styles.count}>{count}</span>
        </button>
      );
    })}
  </div>
);

export default ProjectFilter;
