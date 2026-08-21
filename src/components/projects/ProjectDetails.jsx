import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Tag, { PlaceholderTag } from '../common/Tag';
import styles from './ProjectDetails.module.css';

const DetailBlock = ({ title, children }) => (
  <section className={styles.block}>
    <h3 className={styles.blockTitle}>{title}</h3>
    {children}
  </section>
);

const BulletList = ({ items }) => (
  <ul className={styles.bullets}>
    {items.map((item) => (
      <li key={item} className={styles.bullet}>
        {item}
      </li>
    ))}
  </ul>
);

/** Full case-study view for a single project, shown in a dialog. */
export const ProjectDetails = ({ project, onClose }) => {
  const isOpen = Boolean(project);
  if (!isOpen) return null;

  const titleId = `project-${project.id}-title`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy={titleId}>
      <header className={styles.header}>
        <p className={styles.meta}>
          <span className={styles.year}>{project.year}</span>
        </p>
        <div className={styles.heading}>
          <h2 id={titleId} className={styles.title}>
            {project.title}
          </h2>
          {project.isPlaceholder ? <PlaceholderTag /> : null}
        </div>
        <p className={styles.tagline}>{project.tagline}</p>

        {project.links.github || project.links.demo ? (
          <div className={styles.actions}>
            {project.links.demo ? (
              <Button href={project.links.demo} size="sm" iconRight="external">
                Live demo
              </Button>
            ) : null}
            {project.links.github ? (
              <Button href={project.links.github} size="sm" variant="secondary" iconLeft="github">
                Source code
              </Button>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className={styles.content}>
        <DetailBlock title="Problem">
          <p className={styles.text}>{project.problem}</p>
        </DetailBlock>

        <DetailBlock title="Solution">
          <p className={styles.text}>{project.solution}</p>
        </DetailBlock>

        {project.features?.length ? (
          <DetailBlock title="Features">
            <BulletList items={project.features} />
          </DetailBlock>
        ) : null}

        <DetailBlock title="Technology stack">
          <ul className={styles.tech}>
            {project.technologies.map((technology) => (
              <li key={technology}>
                <Tag variant="accent">{technology}</Tag>
              </li>
            ))}
          </ul>
        </DetailBlock>

        {project.architecture ? (
          <DetailBlock title="Architecture">
            <p className={styles.text}>{project.architecture}</p>
          </DetailBlock>
        ) : null}

        {project.challenges?.length ? (
          <DetailBlock title="Challenges">
            <BulletList items={project.challenges} />
          </DetailBlock>
        ) : null}

        {project.results?.length ? (
          <DetailBlock title="Results">
            <BulletList items={project.results} />
          </DetailBlock>
        ) : null}

        {project.screenshots?.length ? (
          <DetailBlock title="Screenshots">
            <div className={styles.screenshots}>
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src} className={styles.figure}>
                  <img
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    decoding="async"
                    className={styles.screenshot}
                  />
                </figure>
              ))}
            </div>
          </DetailBlock>
        ) : null}
      </div>
    </Modal>
  );
};

export default ProjectDetails;
