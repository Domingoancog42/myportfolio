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
      title="About Me"
    />

    {/* --- Hero row: image + intro text --- */}
    <div className={styles.heroRow}>
      <Reveal className={styles.imageWrapper}>
        <div className={styles.imageFrame}>
          <div className={styles.imageAccent} aria-hidden="true" />
          <img
            src="/domingo-ancog-jr.png"
            alt="Domingo Ancog Jr."
            className={styles.photo}
            loading="lazy"
          />
          <div className={styles.imageBorder} aria-hidden="true" />
        </div>

        {/* Name badge below the photo */}
        <div className={styles.nameBadge}>
          <span className={styles.badgeName}>Domingo Ancog Jr.</span>
          <span className={styles.badgeRole}>Software Developer</span>
        </div>
      </Reveal>

      <Reveal className={styles.introContent} delay={60}>
        <div className={styles.introCard}>
          <div className={styles.introCardAccent} aria-hidden="true" />
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Quick facts in a compact grid */}
        <div className={styles.quickFacts}>
          {about.facts.map((fact) => (
            <div key={fact.label} className={styles.quickFact}>
              <dt className={styles.quickFactLabel}>{fact.label}</dt>
              <dd className={styles.quickFactValue}>{fact.value}</dd>
            </div>
          ))}
        </div>
      </Reveal>
    </div>

    {/* --- Interests row --- */}
    <Reveal className={styles.interestsSection} delay={120}>
      <h3 className={styles.subheading}>Areas of Interest</h3>
      <ul className={styles.interests}>
        {about.interests.map((interest) => (
          <li key={interest} className={styles.interest}>
            <span className={styles.interestDot} aria-hidden="true" />
            <span>{interest}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default AboutSection;
