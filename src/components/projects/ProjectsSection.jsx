import React, { useCallback, useState } from 'react';
import { projects } from '../../data/projects';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import SectionTitle from '../common/SectionTitle';
import Reveal from '../common/Reveal';
import ProjectCarousel from './ProjectCarousel';
import ProjectDetails from './ProjectDetails';

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeDetails = useCallback(() => setSelectedProject(null), []);

  return (
    <Section id={SECTION_IDS.projects}>
      <SectionTitle
        id={`${SECTION_IDS.projects}-title`}
        title="Selected works"
      />

      <Reveal variant="fade">
        <ProjectCarousel projects={projects} onOpenDetails={setSelectedProject} />
      </Reveal>

      <ProjectDetails project={selectedProject} onClose={closeDetails} />
    </Section>
  );
};

export default ProjectsSection;
