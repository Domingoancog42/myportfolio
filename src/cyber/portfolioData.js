const projectImage = (name) => `${process.env.PUBLIC_URL}/projects/${name}`;

export const profile = {
  name: 'Domingo E. Ancog Jr.',
  role: 'Web & System Developer',
  location: 'Philippines',
  email: 'your-email@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-profile/',
};

export const projects = [
  { id: '001', title: 'HRIS Management System', category: 'systems', image: projectImage('inventory-management-cover.png'), description: 'Human Resource Information System for employee records, attendance, leave, payroll, performance, and HR operations.', stack: ['React', 'JavaScript', 'Supabase'], status: 'COMPLETED' },
  { id: '002', title: 'Shopping List Application', category: 'mobile', image: projectImage('task-api-cover.png'), description: 'A practical list-making experience that keeps everyday shopping organised, clear, and quick to update.', stack: ['Flutter', 'Dart', 'Local Storage'], status: 'COMPLETED' },
  { id: '003', title: 'Chess Web Application', category: 'web', image: projectImage('developer-portfolio-cover.png'), description: 'A responsive browser-based chess experience focused on interactive play, clear board state, and polished UI.', stack: ['JavaScript', 'HTML', 'CSS'], status: 'COMPLETED' },
  { id: '004', title: 'Return Service Tracking System', category: 'systems', image: projectImage('records-portal-cover.png'), description: 'A structured system for logging returned items, monitoring service stages, and keeping records traceable.', stack: ['PHP', 'MySQL', 'JavaScript'], status: 'COMPLETED' },
  { id: '005', title: 'Photo Booth Web Application', category: 'web', image: projectImage('weather-dashboard-cover.png'), description: 'A playful, responsive web experience for capturing moments with a simple visual workflow and share-ready output.', stack: ['React', 'CSS', 'JavaScript'], status: 'COMPLETED' },
  { id: '006', title: 'Future Project Node', category: 'web', image: projectImage('cli-toolkit-cover.png'), description: 'Reserved for the next useful product, system, or digital experience currently moving through the build queue.', stack: ['In Planning', 'Open Stack'], status: 'IN DEVELOPMENT' },
];

export const skillGroups = [
  { title: 'FRONTEND', label: 'PRIMARY', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'BACKEND / DATABASE', label: 'PRIMARY', skills: ['PHP', 'MySQL', 'Supabase'] },
  { title: 'MOBILE DEVELOPMENT', label: 'WORKING KNOWLEDGE', skills: ['Flutter', 'Dart'] },
  { title: 'PROGRAMMING', label: 'WORKING KNOWLEDGE', skills: ['Java', 'JavaScript', 'Dart', 'PHP'] },
  { title: 'TOOLS', label: 'PRIMARY', skills: ['Git', 'GitHub', 'VS Code', 'Figma'] },
];

export const timeline = [
  { year: '2026', title: 'WEB & SYSTEM DEVELOPMENT', items: ['Developed information systems for practical workflows.', 'Built responsive web applications with focused interfaces.', 'Designed relational database structures and user flows.', 'Implemented frontend and backend functionality end to end.'] },
  { year: 'CURRENT', title: 'CONTINUOUS BUILD MODE', items: ['Expanding applied skills through production-minded projects.', 'Exploring UI/UX, mobile development, and scalable systems.'] },
];

export const terminalResponses = {
  help: ['AVAILABLE COMMANDS:', 'help  about  skills  projects  contact  clear'],
  about: ['Domingo E. Ancog Jr.', 'Web & System Developer based in the Philippines.'],
  skills: ['React  JavaScript  PHP  Supabase  Flutter  Dart  Java  MySQL'],
  projects: ['HRIS Management System', 'Shopping List Application', 'Chess Web Application', 'Return Service Tracking System', 'Photo Booth Web Application'],
  contact: ['EMAIL: your-email@example.com', 'STATUS: Available for opportunities.'],
};
