import React from 'react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import { NAV_LINKS, SECTION_IDS } from '../../utils/constants';
import { currentYear, scrollToSection } from '../../utils/helpers';
import Container from '../common/Container';
import Icon from '../common/Icon';
import styles from './Footer.module.css';

/* The running colophon. Rendered twice inside the track so the loop point
   lands mid-phrase and the seam is invisible — a single copy would visibly
   snap back to the start. */
const COLOPHON = `${profile.name} · ${profile.role} · ${profile.editionYear} · `;
const MARQUEE_REPEATS = 4;

export const Footer = () => {
  const handleNavClick = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className={`${styles.footer} site-footer`}>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {/* Two identical halves; the animation travels exactly one half. */}
          {[0, 1].map((half) => (
            <span key={half} className={styles.trackHalf}>
              {Array.from({ length: MARQUEE_REPEATS }, (_, index) => (
                <span key={index} className={styles.phrase}>
                  {COLOPHON}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Container>
        <div className={styles.top}>
          <div className={styles.identity}>
            <a
              href={`#${SECTION_IDS.home}`}
              className={styles.brand}
              onClick={(event) => handleNavClick(event, SECTION_IDS.home)}
            >
              <span className={styles.mark} aria-hidden="true">
                {profile.initials}
              </span>
              <span className={styles.name}>{profile.name}</span>
            </a>
            <p className={styles.blurb}>{profile.tagline}</p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            <h2 className={styles.columnTitle}>Index</h2>
            <ul className={styles.navList}>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={styles.navLink}
                    onClick={(event) => handleNavClick(event, link.id)}
                  >
                    <span className={styles.navFolio} aria-hidden="true">
                      {link.folio}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.connect}>
            <h2 className={styles.columnTitle}>Elsewhere</h2>
            <ul className={styles.navList}>
              {socialLinks.map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={styles.socialLink}
                      {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    >
                      <Icon name={link.icon} size={14} />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {currentYear()} {profile.name}
          </p>
          <p className={styles.built}>Set in Fraunces, Inter Tight &amp; JetBrains Mono</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
