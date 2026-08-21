import React from 'react';
import { certifications, education } from '../../data/education';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import SectionTitle from '../common/SectionTitle';
import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import { PlaceholderTag } from '../common/Tag';
import styles from './EducationSection.module.css';

const EducationItem = ({ item, icon }) => (
  <article className={styles.card}>
    <span className={styles.icon} aria-hidden="true">
      <Icon name={icon} size={17} />
    </span>

    <div className={styles.details}>
      <div className={styles.heading}>
        <h4 className={styles.qualification}>{item.qualification}</h4>
        {item.isPlaceholder ? <PlaceholderTag /> : null}
      </div>
      <p className={styles.institution}>{item.institution}</p>

      <p className={styles.meta}>
        <span>{item.period}</span>
        {item.location ? <span className={styles.location}>{item.location}</span> : null}
      </p>

      {item.details?.length ? (
        <ul className={styles.list}>
          {item.details.map((detail) => (
            <li key={detail} className={styles.listItem}>
              {detail}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  </article>
);

export const EducationSection = () => (
  <Section id={SECTION_IDS.education} tinted>
    <SectionTitle
      id={`${SECTION_IDS.education}-title`}
      title="Background and training"
    />

    <div className={styles.columns}>
      <div className={styles.column}>
        <h3 className={styles.columnTitle}>Education</h3>
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 60}>
            <EducationItem item={item} icon="graduation" />
          </Reveal>
        ))}
      </div>

      {certifications.length ? (
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Certifications</h3>
          {certifications.map((item, index) => (
            <Reveal key={item.id} delay={index * 60}>
              <EducationItem item={item} icon="file" />
            </Reveal>
          ))}
        </div>
      ) : null}
    </div>
  </Section>
);

export default EducationSection;
