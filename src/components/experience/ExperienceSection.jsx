import React from 'react';
import { experience } from '../../data/experience';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import SectionTitle from '../common/SectionTitle';
import Timeline from './Timeline';

export const ExperienceSection = () => (
  <Section id={SECTION_IDS.experience} tinted>
    <SectionTitle
      id={`${SECTION_IDS.experience}-title`}
      title="Where I've worked"
    />

    <Timeline items={experience} />
  </Section>
);

export default ExperienceSection;
