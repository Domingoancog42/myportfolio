/* ==========================================================================
   Personal details.

   This is the first file to edit — most of the site reads from it. Fields
   marked "replace" are still stand-ins.
   ========================================================================== */

export const profile = {
  name: 'Domingo E. Ancog Jr.',
  shortName: 'Domingo Ancog', // used where the full name will not fit
  initials: 'DA',

  role: 'Software Developer',
  tagline: 'Building clean, reliable, and scalable software.',

  /**
   * The name as the masthead sets it, one array entry per line.
   *
   * Kept as an array rather than one string: where a name breaks at display
   * size is a typographic decision, not a consequence of the container width,
   * and it has to survive a change of viewport. Each line is also revealed on
   * its own delay, so they land in sequence.
   */
  nameLines: ['Domingo E.', 'Ancog Jr.'],

  /** One or two sentences shown under the masthead headline. */
  intro:
    'I build web applications end to end — accessible React interfaces on the front, ' +
    'pragmatic PHP and Node.js services and relational data models behind them. ' +
    'I care about readable code, sensible structure, and software that stays easy to change.',

  /** replace — shown in the contact section and the masthead colophon. */
  location: 'Philippines',

  /** replace — used by the contact form fallback and the email link. */
  email: 'your.email@example.com',

  /** Short availability note rendered next to the masthead status dot. Set to
      null to hide it. */
  availability: 'Available for new opportunities',

  /**
   * replace — drop a PDF at `public/resume.pdf` and this link resolves
   * correctly on GitHub Pages. Set to null to hide every "Resume" link.
   */
  resumeUrl: null,

  /**
   * Printed on the spine and in the footer. A portfolio is dated the way an
   * edition is; roman numerals because the whole page is set as one.
   */
  editionYear: 'MMXXVI',

  /**
   * The masthead colophon — the short table of facts set beside the headline.
   * Deliberately four entries: it is a caption, not a CV.
   */
  colophon: [
    { label: 'Discipline', value: 'Full-stack web' },
    { label: 'Stack', value: 'React · PHP · MySQL' },
    { label: 'Based in', value: 'Philippines' },
    { label: 'Status', value: 'Open to work' },
  ],
};

export default profile;
