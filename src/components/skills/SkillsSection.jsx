import React from 'react';
import { SECTION_IDS } from '../../utils/constants';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import styles from './SkillsSection.module.css';

const TECH_LOGOS = [
  {
    label: 'React',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    label: 'JavaScript',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    label: 'HTML5',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    label: 'CSS3',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    label: 'TypeScript',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  {
    label: 'Tailwind CSS',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    label: 'PHP',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
  },
  {
    label: 'Node.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    label: 'MySQL',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  },
  {
    label: 'MariaDB',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mariadb/mariadb-original.svg',
  },
  {
    label: 'Git',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  {
    label: 'GitHub',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  },
  {
    label: 'VS Code',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  },
  {
    label: 'Postman',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
  },
];

const LogoGroup = ({ hidden = false }) => (
  <ul className={styles.logoGroup} aria-hidden={hidden ? 'true' : undefined}>
    {TECH_LOGOS.map((logo) => (
      <li key={logo.label} className={styles.logoItem}>
        <img
          className={styles.logoImage}
          src={logo.src}
          alt={hidden ? '' : logo.label}
          loading="lazy"
          decoding="async"
        />
      </li>
    ))}
  </ul>
);

export const SkillsSection = () => (
  <Section id={SECTION_IDS.skills}>
    <h2 id={`${SECTION_IDS.skills}-title`} className="visually-hidden">
      Technologies I work with
    </h2>

    <Reveal variant="fade" className={styles.logoMarquee}>
      <div className={styles.logoViewport} aria-label="Technology logos">
        <div className={styles.logoTrack}>
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </Reveal>
  </Section>
);

export default SkillsSection;
