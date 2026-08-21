/* ==========================================================================
   Technical skills, grouped by category.
   `level` is one of: 'Comfortable' | 'Working knowledge' | 'Learning'
   (see LEVEL_STEPS in components/skills/SkillCard.jsx).
   Keep the wording honest — it is the easiest thing for an interviewer to probe.
   ========================================================================== */

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    description: 'Interfaces that stay accessible, responsive and predictable.',
    skills: [
      { name: 'React', level: 'Comfortable', note: 'Hooks, composition, state co-location' },
      { name: 'JavaScript', level: 'Comfortable', note: 'ES2020+, DOM, async patterns' },
      { name: 'HTML', level: 'Comfortable', note: 'Semantic markup, ARIA, forms' },
      { name: 'CSS', level: 'Comfortable', note: 'Flexbox, grid, custom properties' },
      { name: 'TypeScript', level: 'Working knowledge', note: 'Typed props, interfaces, generics' },
      { name: 'Tailwind CSS', level: 'Working knowledge', note: 'Utility-first design systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    description: 'Server-side logic, integrations and application structure.',
    skills: [
      { name: 'PHP', level: 'Comfortable', note: 'Request handling, sessions, MVC structure' },
      { name: 'Node.js', level: 'Working knowledge', note: 'Express services, file & stream APIs' },
      { name: 'REST APIs', level: 'Comfortable', note: 'Resource design, status codes, auth flows' },
      { name: 'Authentication', level: 'Working knowledge', note: 'Sessions, hashing, access control' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    description: 'Relational modelling and queries that stay readable.',
    skills: [
      { name: 'MySQL', level: 'Comfortable', note: 'Schema design, joins, indexing basics' },
      { name: 'MariaDB', level: 'Comfortable', note: 'Local development via XAMPP' },
      { name: 'SQL', level: 'Comfortable', note: 'Aggregation, constraints, migrations' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    description: 'The day-to-day toolchain around writing and shipping code.',
    skills: [
      { name: 'Git', level: 'Comfortable', note: 'Branching, rebasing, conflict resolution' },
      { name: 'GitHub', level: 'Comfortable', note: 'Pull requests, Actions, Pages' },
      { name: 'VS Code', level: 'Comfortable', note: 'Debugging, extensions, workspace config' },
      { name: 'XAMPP', level: 'Comfortable', note: 'Local Apache / MySQL environments' },
      { name: 'Postman', level: 'Working knowledge', note: 'API testing and collections' },
    ],
  },
  {
    id: 'other',
    title: 'Practices',
    icon: 'compass',
    description: 'How I approach the work, not just what I use.',
    skills: [
      { name: 'Responsive design', level: 'Comfortable', note: 'Mobile-first, intentional breakpoints' },
      { name: 'Accessibility', level: 'Working knowledge', note: 'Semantics, keyboard paths, contrast' },
      { name: 'Code review', level: 'Working knowledge', note: 'Small diffs, clear intent' },
      { name: 'Testing', level: 'Learning', note: 'React Testing Library, unit-level coverage' },
    ],
  },
];

export default skillCategories;
