import React from 'react';
import { projectCategories } from '../../data/projects';
import Icon from '../common/Icon';
import Tag, { PlaceholderTag } from '../common/Tag';
import ProjectCover from './ProjectCover';
import styles from './ProjectCard.module.css';

const MAX_VISIBLE_TECH = 4;

const categoryLabel = (id) =>
  projectCategories.find((category) => category.id === id)?.label ?? 'Project';

export const ProjectCard = ({ project, onOpenDetails }) => {
  const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
  const hiddenCount = project.technologies.length - visibleTech.length;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectCover project={project} />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category}>{categoryLabel(project.category)}</span>
          <span className={styles.year}>{project.year}</span>
        </div>

        <div className={styles.heading}>
          <h3 className={styles.title}>{project.title}</h3>
          {project.isPlaceholder ? <PlaceholderTag /> : null}
        </div>

        <p className={styles.tagline}>{project.tagline}</p>

        <ul className={styles.tech} aria-label="Technologies">
          {visibleTech.map((technology) => (
            <li key={technology}>
              <Tag>{technology}</Tag>
            </li>
          ))}
          {hiddenCount > 0 ? (
            <li>
              <Tag>+{hiddenCount}</Tag>
            </li>
          ) : null}
        </ul>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.detailsButton}
            onClick={() => onOpenDetails(project)}
          >
            <span>View details</span>
            <Icon name="arrowRight" size={15} className={styles.detailsIcon} />
            <span className="visually-hidden">for {project.title}</span>
          </button>

          <div className={styles.links}>
            {project.links.github ? (
              <a
                href={project.links.github}
                className={`${styles.iconLink} tap-target`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              >
                <Icon name="github" size={17} />
              </a>
            ) : null}
            {project.links.demo ? (
              <a
                href={project.links.demo}
                className={`${styles.iconLink} tap-target`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} live demo (opens in a new tab)`}
              >
                <Icon name="external" size={17} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
