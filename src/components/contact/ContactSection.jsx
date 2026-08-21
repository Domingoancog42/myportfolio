import React from 'react';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import SectionTitle from '../common/SectionTitle';
import Reveal from '../common/Reveal';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import styles from './ContactSection.module.css';

export const ContactSection = () => (
  <Section id={SECTION_IDS.contact}>
    <SectionTitle
      id={`${SECTION_IDS.contact}-title`}
      title="Let's work together"
    />

    <div className={styles.layout}>
      <Reveal className={styles.formColumn}>
        <ContactForm />
      </Reveal>

      <Reveal className={styles.linksColumn} delay={80}>
        <h3 className={styles.columnTitle}>Other ways to reach me</h3>
        <SocialLinks />
      </Reveal>
    </div>
  </Section>
);

export default ContactSection;
