import React from 'react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import { SECTION_IDS } from '../../utils/constants';
import { scrollToSection } from '../../utils/helpers';
import Container from '../common/Container';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import styles from './Hero.module.css';

const secondaryLinks = socialLinks.filter((link) => link.id !== 'email');
const portrait = {
  primary: `${process.env.PUBLIC_URL}/Domingo.png`,
  alternate: `${process.env.PUBLIC_URL}/Ancog.jpeg`,
};
const PIXEL_COLUMNS = 12;
const PIXEL_ROWS = 10;
const portraitTiles = Array.from({ length: PIXEL_COLUMNS * PIXEL_ROWS }, (_, index) => {
  const x = index % PIXEL_COLUMNS;
  const y = Math.floor(index / PIXEL_COLUMNS);
  const xPosition = PIXEL_COLUMNS === 1 ? 0 : (x / (PIXEL_COLUMNS - 1)) * 100;
  const yPosition = PIXEL_ROWS === 1 ? 0 : (y / (PIXEL_ROWS - 1)) * 100;

  return {
    key: `${x}-${y}`,
    style: {
      '--tile-delay': `${(x + y) * 18 + (x % 3) * 7}ms`,
      backgroundPosition: `${xPosition}% ${yPosition}%`,
    },
  };
});

/**
 * The masthead.
 *
 * Set as the title page of a monograph: folio and standfirst at the head, the
 * name at display size beneath it, a rule, then the standfirst copy and the
 * colophon side by side. The asymmetry is the point — the name breaks out past
 * the text column while the metadata stays inside it.
 *
 * The name carries the <h1>. A portfolio's subject is the person, and setting
 * a slogan as the page's only top-level heading leaves both the document
 * outline and the search result describing nobody.
 */
export const Hero = () => (
  <section id={SECTION_IDS.home} aria-labelledby="home-title" className={styles.hero}>
    <Container className={styles.inner}>
      {/* Each line is clipped and uncovered on its own delay. The wrapper spans
          are what the reveal clips against — clipping the <h1> itself would
          reveal the whole block in one movement.

          The space between lines is a real text node, not just a line break.
          Without it the heading's text content runs together as
          "Domingo E.Ancog Jr." — which is exactly the string a screen reader
          computes the accessible name from, and what a search result shows.
          It collapses to nothing visually, because it sits between two
          block-level spans. */}
      <div className={styles.nameStage}>
        <h1 id="home-title" className={styles.name}>
          {profile.nameLines.map((line, position) => (
            <React.Fragment key={line}>
              {position > 0 ? ' ' : null}
              <span className={styles.nameLine}>
                <Reveal
                  as="span"
                  variant="mask"
                  delay={140 + position * 110}
                  className={styles.nameInk}
                >
                  {line}
                </Reveal>
              </span>
            </React.Fragment>
          ))}
        </h1>

        <Reveal
          as="figure"
          variant="fade"
          delay={300}
          className={styles.portrait}
          style={{ '--portrait-hover': `url("${portrait.alternate}")` }}
        >
          <img
            className={styles.portraitImage}
            src={portrait.primary}
            alt={profile.name}
            width="1056"
            height="992"
            loading="eager"
            decoding="async"
          />
          <span className={styles.portraitPixels} aria-hidden="true">
            {portraitTiles.map((tile) => (
              <span key={tile.key} className={styles.pixelTile} style={tile.style} />
            ))}
          </span>
        </Reveal>
      </div>

      <Reveal variant="rule" delay={380} className={styles.rule} />

      <div className={styles.body}>
        <div className={styles.lede}>
          <Reveal as="p" delay={440} className={styles.role}>
            {profile.role}
            <span className={styles.sep} aria-hidden="true">
              /
            </span>
            {profile.location}
          </Reveal>

          <Reveal as="p" delay={500} className={styles.intro}>
            {profile.intro}
          </Reveal>

          <Reveal delay={560} className={styles.actions}>
            <Button iconRight="arrowRight" onClick={() => scrollToSection(SECTION_IDS.projects)}>
              View selected works
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection(SECTION_IDS.contact)}>
              Get in touch
            </Button>
          </Reveal>

          <Reveal as="ul" delay={620} className={styles.links}>
            {secondaryLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={styles.link}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Icon name={link.icon} size={14} />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
            {profile.resumeUrl ? (
              <li>
                <a
                  href={profile.resumeUrl}
                  className={styles.link}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Icon name="file" size={14} />
                  <span>Resume</span>
                </a>
              </li>
            ) : null}
          </Reveal>
        </div>

        {/* The colophon: a printer's table of facts, set as a definition list
            so the label/value pairing is structural rather than visual. */}
        <Reveal as="dl" variant="fade" delay={520} className={styles.colophon}>
          {profile.colophon.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>

    </Container>

    {/* Anchored to the section, not the content block, so it sits on the foot
        of the fold rather than wherever the copy happens to end — but wrapped
        in its own Container so it still lines up with the left margin of the
        type above it. */}
    <div className={styles.cueRow} aria-hidden="true">
      <Container>
        <div className={styles.cue}>
          <span className={styles.cueLabel}>Scroll</span>
          <span className={styles.cueTrack}>
            <span className={styles.cueDot} />
          </span>
        </div>
      </Container>
    </div>
  </section>
);

export default Hero;
