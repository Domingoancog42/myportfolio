import React from 'react';
import Tag, { PlaceholderTag } from '../common/Tag';
import { formatPeriod } from '../../utils/helpers';
import styles from './ExperienceCard.module.css';

/** A single timeline entry. */
export const ExperienceCard = ({ item }) => (
  <article className={styles.card}>
    <div className={styles.meta}>
      <time className={styles.period}>{formatPeriod(item.startDate, item.endDate)}</time>
      {item.type ? <span className={styles.type}>{item.type}</span> : null}
    </div>

    <div className={styles.heading}>
      <h3 className={styles.role}>{item.role}</h3>
      {item.isPlaceholder ? <PlaceholderTag /> : null}
    </div>
    <p className={styles.organization}>{item.organization}</p>

    <p className={styles.summary}>{item.summary}</p>

    {item.responsibilities?.length ? (
      <ul className={styles.responsibilities}>
        {item.responsibilities.map((responsibility) => (
          <li key={responsibility} className={styles.responsibility}>
            {responsibility}
          </li>
        ))}
      </ul>
    ) : null}

    {item.technologies?.length ? (
      <ul className={styles.tech} aria-label="Technologies used">
        {item.technologies.map((technology) => (
          <li key={technology}>
            <Tag>{technology}</Tag>
          </li>
        ))}
      </ul>
    ) : null}
  </article>
);

export default ExperienceCard;
