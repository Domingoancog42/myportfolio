/* ==========================================================================
   Project showcase.

   The first entry (this portfolio) is real. ⚠️ EVERY OTHER ENTRY IS A
   TEMPLATE: `isPlaceholder: true` renders a visible "Placeholder" tag on the
   card and in the details dialog so nothing reads as a fabricated claim.
   Replace the content and delete the flag as you add real work.

   Fields:
     category      — must match an id in `projectCategories`
     image         — card thumbnail, or null to use the generated cover
     screenshots   — [{ src, alt }] shown in the details dialog
     links.github  — repository URL, or null to hide the button
     links.demo    — live URL, or null to hide the button

   ── Adding images ─────────────────────────────────────────────────────────
   Drop the files into `public/projects/` and reference them with IMG(), which
   builds a path that works both locally and on GitHub Pages:

     image: IMG('inventory-cover.png'),
     screenshots: [
       { src: IMG('inventory-dashboard.png'), alt: 'Inventory dashboard showing stock levels' },
       { src: IMG('inventory-report.png'),    alt: 'Monthly stock report view' },
     ],

   Card thumbnails are displayed at 16:9 — around 1200×675 is plenty. `alt` is
   required: describe what the screenshot shows, not "screenshot of X".
   See public/projects/README.md for the full notes.
   ========================================================================== */

/**
 * Resolves a filename in `public/projects/` to a URL.
 * PUBLIC_URL is '' in development and '.' in the production build (set by the
 * `homepage` field), so the same path works locally and on GitHub Pages.
 */
export const IMG = (filename) => `${process.env.PUBLIC_URL}/projects/${filename}`;

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'systems', label: 'Systems' },
  { id: 'other', label: 'Other' },
];

export const projects = [
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'web',
    year: '2026',
    featured: true,
    tagline: 'A static, accessible portfolio built with React and deployed on GitHub Pages.',
    problem:
      'I needed a portfolio that loads fast, works without a backend, and stays easy to update — ' +
      'without dragging in a component library or a CMS for what is fundamentally a content site.',
    solution:
      'A single-page React application where every piece of content lives in plain data modules. ' +
      'Sections are anchor-linked rather than routed, so the whole site is a static bundle that ' +
      'GitHub Pages can serve directly, with no server, no router fallback and no hydration step.',
    features: [
      'Light and dark themes driven entirely by CSS custom properties, with no flash on first paint',
      'Anchor-based navigation with an active-section indicator backed by IntersectionObserver',
      'Filterable project grid with an accessible details dialog (focus trap, Escape to close)',
      'Contact form with client-side validation and a mailto fallback when no endpoint is configured',
      'Reveal-on-scroll animations that switch off under prefers-reduced-motion',
    ],
    architecture:
      'Create React App for the build, CSS Modules for component-scoped styling, and a small set of ' +
      'custom hooks (theme, scroll, active section, reveal, focus trap) instead of runtime dependencies. ' +
      'Content is separated from presentation: components read from `src/data/*`, so updating the site ' +
      'means editing data, not JSX.',
    challenges: [
      'Preventing a theme flash before React mounts — solved with a tiny inline script that applies the stored theme in <head>.',
      'Keeping the active-nav indicator stable while smooth-scrolling, which required tuning the observer root margin against the sticky navbar height.',
      'Making the details dialog fully keyboard-operable without pulling in a modal library.',
    ],
    results: [
      'Zero runtime dependencies beyond React and React DOM',
      'Fully static output — deployable to GitHub Pages from a single build step',
      'Keyboard-navigable end to end, with visible focus states throughout',
    ],
    technologies: ['React', 'Motion', 'Lenis', 'CSS Modules', 'GitHub Pages'],
    image: IMG('developer-portfolio-cover.png'),
    screenshots: [],
    links: {
      // replace — these pointed at the account this template was set up for.
      github: 'https://github.com/your-username/my-portfolio',
      demo: null, // set once GitHub Pages is live, e.g. 'https://your-username.github.io/my-portfolio'
    },
    isPlaceholder: false,
  },
  {
    id: 'inventory-management',
    title: 'Inventory Management System',
    category: 'fullstack',
    year: 'Year',
    featured: true,
    tagline: 'Stock tracking and reporting for a small business, with role-based access.',
    problem:
      'Describe the concrete problem this project solved. Who was struggling with what, and what ' +
      'was the cost of the manual process it replaced?',
    solution:
      'Describe the approach you took and the shape of the system: the main flows, the data model, ' +
      'and the decisions that made it work for its users.',
    features: [
      'The core capability the system provides',
      'A secondary feature that shows depth (reporting, permissions, audit trail)',
      'Something that required real thought — batching, reconciliation, offline behaviour',
    ],
    architecture:
      'Outline the layers: request handling, business logic, persistence. Mention how the pieces ' +
      'communicate and where state lives.',
    challenges: [
      'A technical problem you hit and how you diagnosed it.',
      'A constraint you designed around — performance, data volume, or a legacy integration.',
    ],
    results: [
      'A measurable or observable outcome',
      'What the users could do afterwards that they could not before',
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: IMG('inventory-management-cover.png'),
    screenshots: [],
    links: { github: null, demo: null },
    isPlaceholder: true,
  },
  {
    id: 'task-api',
    title: 'Task Management API',
    category: 'systems',
    year: 'Year',
    featured: false,
    tagline: 'A REST API with token authentication, validation and structured error handling.',
    problem: 'What did this service need to do, and why was an API the right shape for it?',
    solution:
      'Describe the resource design, the authentication model, and how you kept the surface ' +
      'consistent across endpoints.',
    features: [
      'Resource endpoints with consistent status codes and error payloads',
      'Authentication and authorisation model',
      'Request validation and input sanitisation',
    ],
    architecture:
      'Describe the routing layer, service layer and data access layer, plus how configuration ' +
      'and secrets are handled between environments.',
    challenges: [
      'A design decision you reversed and what changed your mind.',
      'How you handled a cross-cutting concern such as logging or rate limiting.',
    ],
    results: ['What the API enabled', 'How it was tested or verified'],
    technologies: ['Node.js', 'Express', 'MySQL', 'REST APIs', 'Postman'],
    image: IMG('task-api-cover.png'),
    screenshots: [],
    links: { github: null, demo: null },
    isPlaceholder: true,
  },
  {
    id: 'records-portal',
    title: 'Student Records Portal',
    category: 'fullstack',
    year: 'Year',
    featured: false,
    tagline: 'A records portal with search, filtering and printable reports.',
    problem: 'What record-keeping problem did this address, and for whom?',
    solution: 'How you structured the data, the search, and the reporting output.',
    features: [
      'Search and filtering across a large record set',
      'Role-separated views for different kinds of user',
      'Exportable or printable reports',
    ],
    architecture: 'Describe the schema, the query strategy, and how you kept page loads fast.',
    challenges: [
      'How you kept queries efficient as the dataset grew.',
      'A data integrity problem and the constraint or migration that fixed it.',
    ],
    results: ['Outcome for the people using it', 'Anything you measured'],
    technologies: ['PHP', 'MariaDB', 'JavaScript', 'XAMPP'],
    image: IMG('records-portal-cover.png'),
    screenshots: [],
    links: { github: null, demo: null },
    isPlaceholder: true,
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    category: 'web',
    year: 'Year',
    featured: false,
    tagline: 'A responsive dashboard consuming a third-party API, with caching and error states.',
    problem: 'What made a purpose-built dashboard worth writing rather than using an existing one?',
    solution: 'How you fetched, cached and rendered the data, and how you handled failure.',
    features: [
      'Location search with debounced input',
      'Client-side caching to avoid redundant requests',
      'Explicit loading, empty and error states',
    ],
    architecture: 'Describe the data-fetching layer, state management, and the component boundaries.',
    challenges: [
      'How you handled rate limits or flaky responses.',
      'A rendering or layout problem you had to solve for small screens.',
    ],
    results: ['What the finished dashboard does well', 'What you would change next'],
    technologies: ['React', 'JavaScript', 'REST APIs', 'CSS'],
    image: IMG('weather-dashboard-cover.png'),
    screenshots: [],
    links: { github: null, demo: null },
    isPlaceholder: true,
  },
  {
    id: 'cli-toolkit',
    title: 'Developer CLI Toolkit',
    category: 'other',
    year: 'Year',
    featured: false,
    tagline: 'A small command-line tool that automates a repetitive part of my workflow.',
    problem: 'Which manual task was slow or error-prone enough to be worth automating?',
    solution: 'How the tool works, what it reads and writes, and how it fails safely.',
    features: [
      'The primary command and what it does',
      'Configuration and sensible defaults',
      'Dry-run mode or another safety mechanism',
    ],
    architecture: 'Describe the module layout, argument parsing, and side-effect boundaries.',
    challenges: ['A cross-platform or filesystem edge case you handled.'],
    results: ['Time saved, or mistakes it now prevents'],
    technologies: ['Node.js', 'JavaScript', 'Git'],
    image: IMG('cli-toolkit-cover.png'),
    screenshots: [],
    links: { github: null, demo: null },
    isPlaceholder: true,
  },
];

export default projects;
