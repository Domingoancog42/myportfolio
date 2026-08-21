import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import useScroll from '../../hooks/useScroll';
import useTheme from '../../hooks/useTheme';
import useFocusTrap from '../../hooks/useFocusTrap';
import { profile } from '../../data/profile';
import { NAV_LINKS, NAV_SCROLL_THRESHOLD, SECTION_IDS } from '../../utils/constants';
import { cx, scrollToSection } from '../../utils/helpers';
import Container from '../common/Container';
import Icon from '../common/Icon';
import styles from './Navbar.module.css';

/* The menu panel and its items, as one staggered sequence. Kept out of the
   component so the objects are not rebuilt on every render. */
const panelMotion = {
  initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  animate: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
  exit: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
};

const itemMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

/**
 * The masthead.
 *
 * Set like the head of a printed page: wordmark on the left, the index across
 * the right, one hairline underneath, nothing else. It thins as you scroll —
 * the rule darkens and the bar loses height — rather than growing a shadow or
 * a filled background, so it never becomes a floating slab over the paper.
 */
export const Navbar = ({ activeSection }) => {
  const isScrolled = useScroll(NAV_SCROLL_THRESHOLD);
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useFocusTrap(menuRef, isMenuOpen, closeMenu);

  // The menu is a small-screen affordance only; widening past the breakpoint
  // while it is open would otherwise leave it stuck over the page.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)');
    const onChange = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    closeMenu();
    scrollToSection(id);
  };

  return (
    <>
      <header className={cx(styles.header, 'site-header', isScrolled && styles.scrolled)}>
        <Container className={styles.inner}>
          <a
            href={`#${SECTION_IDS.home}`}
            className={styles.brand}
            onClick={(event) => handleNavClick(event, SECTION_IDS.home)}
          >
            <span className={styles.monogram} aria-hidden="true">
              {profile.initials}
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{profile.name}</span>
              <span className={styles.brandRole}>{profile.role}</span>
            </span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.desktopList}>
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={cx(styles.desktopLink, isActive && styles.active)}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(event) => handleNavClick(event, link.id)}
                    >
                      <span className={styles.linkLabel}>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.iconButton} tap-target`}
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            >
              <Icon name={isDark ? 'sun' : 'moon'} size={16} />
            </button>

            <button
              type="button"
              className={cx(styles.iconButton, styles.menuButton, 'tap-target')}
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <Icon name={isMenuOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              className={styles.mobileMenu}
              {...panelMotion}
            >
              <nav aria-label="Mobile">
                <ul className={styles.mobileList}>
                  {NAV_LINKS.map((link, position) => {
                    const isActive = activeSection === link.id;
                    return (
                      <motion.li
                        key={link.id}
                        {...itemMotion}
                        transition={{
                          // Items follow the panel rather than racing it: the
                          // clip finishes around 0.42s, so the stagger starts
                          // just after it has opened enough to show them.
                          delay: 0.14 + position * 0.045,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <a
                          href={`#${link.id}`}
                          className={cx(styles.mobileLink, isActive && styles.active)}
                          aria-current={isActive ? 'true' : undefined}
                          onClick={(event) => handleNavClick(event, link.id)}
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Sibling of the header so it can cover the page without tinting the bar. */}
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className={styles.scrim}
            onClick={closeMenu}
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
