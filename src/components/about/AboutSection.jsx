import React from 'react';
import { about } from '../../data/about';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import SectionTitle from '../common/SectionTitle';
import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import styles from './AboutSection.module.css';

export const AboutSection = () => (
  <Section id={SECTION_IDS.about} tinted>
    <SectionTitle
      id={`${SECTION_IDS.about}-title`}
      title="How I work and what I care about"
    />

    <div className={styles.layout}>
      <Reveal className={styles.narrative}>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}

        <h3 className={styles.subheading}>Areas of interest</h3>
        <ul className={styles.interests}>
          {about.interests.map((interest) => (
            <li key={interest} className={styles.interest}>
              <Icon name="check" size={15} className={styles.check} />
              <span>{interest}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className={styles.facts} delay={80}>
        <h3 className={styles.factsTitle}>At a glance</h3>
        <dl className={styles.factList}>
          {about.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>

  </Section>
);

export default AboutSection;
