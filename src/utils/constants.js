/* ==========================================================================
   Application-wide constants.
   ========================================================================== */

/** Section ids — these double as the anchor targets used by the navbar. */
export const SECTION_IDS = {
  home: 'home',
  about: 'about',
  skills: 'skills',
  experience: 'experience',
  projects: 'projects',
  education: 'education',
  contact: 'contact',
};

/**
 * The page index, in document order.
 *
 * This is the spine of the whole layout: the folio numbers printed beside each
 * section heading, the entries in the masthead nav, and the marks on the index
 * rail all read from here, so they can never disagree about what section 04
 * is. `folio` is the printed number; `short` is the abbreviated form the rail
 * uses when there is no room for the full word.
 */
export const PAGE_INDEX = [
  { id: SECTION_IDS.home, folio: '00', label: 'Colophon', short: 'Col' },
  { id: SECTION_IDS.about, folio: '01', label: 'Profile', short: 'Pro' },
  { id: SECTION_IDS.skills, folio: '02', label: 'Practice', short: 'Pra' },
  { id: SECTION_IDS.experience, folio: '03', label: 'Record', short: 'Rec' },
  { id: SECTION_IDS.projects, folio: '04', label: 'Projects', short: 'Prj' },
  { id: SECTION_IDS.education, folio: '05', label: 'Studies', short: 'Std' },
  { id: SECTION_IDS.contact, folio: '06', label: 'Contact', short: 'Con' },
];

/** Look up a section's index entry — used for the folio beside each heading. */
export const indexEntry = (id) => PAGE_INDEX.find((entry) => entry.id === id) ?? null;

/** Masthead navigation. The colophon is reachable via the wordmark, so it is
    left out of the link list rather than duplicated. */
export const NAV_LINKS = PAGE_INDEX.filter((entry) => entry.id !== SECTION_IDS.home);

/** Ids observed by `useActiveSection`. */
export const OBSERVED_SECTION_IDS = PAGE_INDEX.map((entry) => entry.id);

/** Must match the key used by the anti-flash script in public/index.html. */
export const THEME_STORAGE_KEY = 'portfolio-theme';

export const THEMES = {
  light: 'light',
  dark: 'dark',
};

/** Scroll distance (px) after which the navbar switches to its compact state. */
export const NAV_SCROLL_THRESHOLD = 16;

/** Scroll distance (px) after which the back-to-top button appears. */
export const SCROLL_TOP_THRESHOLD = 600;

/**
 * Contact form endpoint.
 *
 * GitHub Pages serves static files only, so there is no server to POST to.
 * Two supported modes:
 *   1. Leave this empty — the form validates locally and opens the visitor's
 *      mail client with the message pre-filled. Works everywhere, no signup.
 *   2. Paste a form-backend URL (Formspree, Web3Forms, Basin, …) — the form
 *      POSTs JSON to it directly from the browser.
 *
 * Set it here, or via a REACT_APP_CONTACT_ENDPOINT environment variable at build time.
 */
export const CONTACT_ENDPOINT = process.env.REACT_APP_CONTACT_ENDPOINT || '';

export const FORM_LIMITS = {
  nameMax: 80,
  messageMin: 20,
  messageMax: 1500,
};
