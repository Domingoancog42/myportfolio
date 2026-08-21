/* ==========================================================================
   Small, dependency-free helpers.
   ========================================================================== */

import { getScroller } from './smoothScroll';

/**
 * Joins class names, ignoring falsy values.
 * cx(styles.card, isActive && styles.active) -> "card active"
 */
export const cx = (...classNames) => classNames.filter(Boolean).join(' ');

/** True when the visitor has asked the OS to reduce motion. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scrolls to a section by id, offsetting for the sticky masthead and updating
 * the URL hash without triggering the browser's own jump.
 *
 * Routed through Lenis when it is running. A plain `window.scrollTo` would
 * appear to work and then be undone on the next frame, because Lenis owns the
 * scroll position while it is active — so the native path is only taken when
 * no scroller is registered (touch, reduced motion, tests).
 */
export const scrollToSection = (id) => {
  const target = document.getElementById(id);
  if (!target) return;

  const navHeight =
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height-compact'),
      10
    ) || 58;

  const offset = -(navHeight + 12);
  const scroller = getScroller();

  if (scroller) {
    scroller.scrollTo(target, { offset });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  if (window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
};

/** Pragmatic email check — deliberately permissive, the server is the real gate. */
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** Formats a date range for the experience timeline. */
export const formatPeriod = (start, end) => [start, end].filter(Boolean).join(' — ');

/** Current year, for the footer copyright. */
export const currentYear = () => new Date().getFullYear();
