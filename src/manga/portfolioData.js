const projectImage = (name) => `${process.env.PUBLIC_URL}/projects/${name}`;
const certificateImage = (name) => `${process.env.PUBLIC_URL}/certificates/${name}`;
const publicImage = (name) => `${process.env.PUBLIC_URL}/${name}`;

export const profile = {
  name: 'Domingo E. Ancog Jr.',
  shortName: 'Domingo',
  role: 'Web & System Developer',
  email: 'domingo.ancog42@gmail.com',
  github: 'https://github.com/Domingoancog42',
  githubLabel: 'github.com/Domingoancog42',
  linkedin: 'https://www.linkedin.com/in/domingo-ancog-999b72389',
  linkedinLabel: 'www.linkedin.com/in/domingo-ancog-999b72389',
  facebook: 'https://www.facebook.com/Domingo.ancog.42',
  instagram: 'https://www.instagram.com/dzong_21/',
  location: 'Philippines',
  resume: `${process.env.PUBLIC_URL}/ANCOG.pdf`,
};

/* Icon links under the hero buttons. Entries with an empty href are skipped,
   so an unset network simply does not render. */
export const socialLinks = [
  { id: 'github', label: 'GitHub', href: profile.github },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { id: 'facebook', label: 'Facebook', href: profile.facebook },
  { id: 'instagram', label: 'Instagram', href: profile.instagram },
];

export const projects = [
  {
    id: '001',
    title: 'HRIS Management System',
    image: publicImage('hris.png'),
    gallery: [
      { src: publicImage('hris.png'), alt: 'HRIS management system interface' },
    ],
    description: 'A Human Resource Information System for managing employees, attendance, leave, payroll, performance, and HR operations.',
    technologies: ['React', 'JavaScript', 'MySQL'],
    status: 'COMPLETED',
    features: ['Employee management', 'Attendance & leave', 'Payroll workflows', 'Performance records'],
  },
  {
    id: '002',
    title: 'Shopping List Application',
    image: publicImage('shoppinglist.jpg'),
    gallery: [
      { src: publicImage('shoppinglist.jpg'), alt: 'Shopping List application home screen' },
      { src: publicImage('shoppinglist1.jpg'), alt: 'Shopping List application item screen' },
      { src: publicImage('shoppinglist2.jpg'), alt: 'Shopping List application list screen' },
      { src: publicImage('shoppinglist3.jpg'), alt: 'Shopping List application completed interface' },
    ],
    description: 'A Flutter shopping list app with a simple, friendly interface for organising everyday purchases.',
    technologies: ['Flutter', 'Dart', 'UI/UX Design'],
    status: 'COMPLETED',
    role: 'UI/UX Designer',
    partner: { name: 'Michael Nacaya', role: 'Developer' },
  },
  {
    id: '003',
    title: 'Game Development Project',
    image: publicImage('Gamedev.jpg'),
    gallery: [
      { src: publicImage('Gamedev.jpg'), alt: 'C# game development project interface' },
    ],
    description: 'A C# game project with an interface designed to keep gameplay clear, engaging, and easy to follow.',
    technologies: ['C#', 'Game Development', 'UI/UX Design'],
    status: 'COMPLETED',
    role: 'UI/UX Designer',
    partner: { name: 'Michael Nacaya', role: 'Developer' },
  },
  {
    id: '004',
    title: 'Employee Attendance Payroll System',
    image: projectImage('records-portal-cover.png'),
    description: 'An employee attendance and payroll system for recording work attendance and managing payroll information efficiently.',
    technologies: ['JavaScript', 'PHP', 'MySQL'],
    status: 'COMPLETED',
  },
];

export const abilities = [
  { id: '01', title: 'WEB DEVELOPMENT', type: 'FRONTEND', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { id: '02', title: 'SYSTEMS & DATA', type: 'BACKEND', skills: ['PHP', 'Supabase', 'MySQL'] },
  { id: '03', title: 'MOBILE BUILD', type: 'MOBILE', skills: ['Flutter', 'Dart'] },
  { id: '04', title: 'PROGRAMMING', type: 'LANGUAGES', skills: ['Java', 'JavaScript', 'Dart', 'PHP'] },
  { id: '05', title: 'CREATIVE TOOLKIT', type: 'TOOLS', skills: ['Git', 'GitHub', 'VS Code', 'Figma'] },
  { id: '06', title: 'AI DEVELOPMENT TOOLS', type: 'AI AGENTS', skills: ['OpenAI Codex', 'Cursor', 'Claude', 'Antigravity', 'GitHub Copilot'] },
];

/* EXAMPLE DATA — replace these six entries with your real certificates.
   "image" points at public/certificates/<file>. If the file is missing, the card
   falls back to a drawn manga seal, so the section never shows a broken image.
   "url" is the public verification link; drop the key to hide the VERIFY button. */
export const certificates = [
  {
    id: '01',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'MARCH 2024',
    credentialId: 'FCC-RWD-2024-0142',
    url: 'https://www.freecodecamp.org/certification/example/responsive-web-design',
    image: certificateImage('responsive-web-design.png'),
    summary: 'Semantic HTML, flexbox and grid layouts, and accessible responsive interfaces built across five projects.',
    skills: ['HTML5', 'CSS3', 'Accessibility'],
  },
  {
    id: '02',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'JUNE 2024',
    credentialId: 'FCC-JS-2024-0873',
    url: 'https://www.freecodecamp.org/certification/example/javascript-algorithms',
    image: certificateImage('javascript-algorithms.png'),
    summary: 'ES6, recursion, functional programming, and the data structures behind everyday application logic.',
    skills: ['JavaScript', 'ES6', 'Algorithms'],
  },
  {
    id: '03',
    title: 'React Front-End Development',
    issuer: 'Meta · Coursera',
    date: 'SEPTEMBER 2024',
    credentialId: 'META-REACT-9F2K41',
    url: 'https://coursera.org/verify/example',
    image: certificateImage('react-frontend.png'),
    summary: 'Component architecture, hooks, state management, and routing for production single-page applications.',
    skills: ['React', 'Hooks', 'State Management'],
  },
  {
    id: '04',
    title: 'Database Design and SQL Fundamentals',
    issuer: 'Oracle Academy',
    date: 'NOVEMBER 2024',
    credentialId: 'OA-SQL-2024-5518',
    url: 'https://education.oracle.com/verify/example',
    image: certificateImage('database-sql.png'),
    summary: 'Relational modelling, normalisation, joins, and query tuning applied to real record-keeping systems.',
    skills: ['SQL', 'MySQL', 'Data Modelling'],
  },
  {
    id: '05',
    title: 'Mobile App Development with Flutter',
    issuer: 'Google Developers',
    date: 'FEBRUARY 2025',
    credentialId: 'GD-FLTR-2025-0264',
    url: 'https://developers.google.com/certification/verify/example',
    image: certificateImage('flutter-mobile.png'),
    summary: 'Widget composition, state handling, and local storage patterns for cross-platform Android and iOS builds.',
    skills: ['Flutter', 'Dart', 'Mobile UI'],
  },
  {
    id: '06',
    title: 'Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'MAY 2025',
    credentialId: 'CISCO-CSE-2025-7731',
    url: 'https://www.credly.com/badges/example',
    image: certificateImage('cybersecurity-essentials.png'),
    summary: 'Threat models, secure authentication, and the defensive practices behind trustworthy web systems.',
    skills: ['Security', 'Auth', 'Best Practices'],
  },
];
