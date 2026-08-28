/* ==========================================================================
   About section content.
   Written in the first person — adjust the wording to sound like you.
   ========================================================================== */

export const about = {
  /** Rendered as separate paragraphs, in order. */
  paragraphs: [
    'I am a 4th year IT student from PHINMA Cagayan de Oro College focused on web and system applications. Most of my work sits between a ' +
      'React interface and a relational database — building the screens people actually use, the ' +
      'endpoints behind them, and the schema underneath.',
    'I like problems where the requirements are still fuzzy and the job is partly to figure out ' +
      'what should be built. I would rather ship something small that works and iterate than plan ' +
      'a large system that never lands.',
  ],

  /** Development philosophy — short, specific principles. */
  principles: [
    {
      id: 'clarity',
      icon: 'code',
      title: 'Clarity over cleverness',
      description:
        'Code is read far more often than it is written. I optimise for the next person opening the file.',
    },
    {
      id: 'foundations',
      icon: 'layers',
      title: 'Get the foundations right',
      description:
        'Data models, naming and boundaries are expensive to change later. I spend the time up front.',
    },
    {
      id: 'users',
      icon: 'users',
      title: 'Build for real users',
      description:
        'Accessibility, error states and slow connections are part of the feature, not a follow-up ticket.',
    },
    {
      id: 'iterate',
      icon: 'refresh',
      title: 'Ship, then refine',
      description:
        'Small increments that reach production beat large branches that stall in review.',
    },
  ],

  /** Areas of interest — kept short so the section stays scannable. */
  interests: [
    'Design systems and reusable component APIs',
    'API design and data modelling',
    'Performance and page-load budgets',
    'Web accessibility',
    'Developer tooling and automation',
  ],

  /** Quick facts rendered as a compact definition list. */
  facts: [
    { label: 'Focus', value: 'Full-stack web development' },
    { label: 'Core stack', value: 'React · JavaScript · PHP · MySQL' },
    { label: 'Currently learning', value: 'TypeScript · automated testing' },
    { label: 'Working on', value: 'Small tools that remove repetitive work' },
  ],
};

export default about;
