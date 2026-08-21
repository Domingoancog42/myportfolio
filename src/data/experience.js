/* ==========================================================================
   Work / project experience timeline.

   ⚠️ EVERY ENTRY BELOW IS A TEMPLATE.
   `isPlaceholder: true` renders a visible "Placeholder" tag on the card so
   nothing here can be mistaken for a real claim. Replace the content with
   your own history and delete the flag — the tag disappears on its own.
   Delete entries you don't need; an empty array renders a neutral empty state.
   ========================================================================== */

export const experience = [
  {
    id: 'role-current',
    role: 'Role or position',
    organization: 'Organisation name',
    type: 'Full-time · On-site', // e.g. Internship · Remote
    startDate: 'Month Year',
    endDate: 'Present',
    summary:
      'One or two sentences describing the scope of the work: what the team owned, ' +
      'what you were responsible for, and the kind of problems you solved.',
    responsibilities: [
      'A concrete responsibility, written as an outcome rather than a task.',
      'Something you built or maintained, with the scale or constraint that made it interesting.',
      'How you collaborated — reviews, handovers, working with non-engineers.',
    ],
    technologies: ['React', 'JavaScript', 'PHP', 'MySQL', 'Git'],
    isPlaceholder: true,
  },
  {
    id: 'role-previous',
    role: 'Earlier role or position',
    organization: 'Organisation name',
    type: 'Part-time · Remote',
    startDate: 'Month Year',
    endDate: 'Month Year',
    summary:
      'A short description of an earlier position, freelance engagement, or academic project ' +
      'where you shipped something real.',
    responsibilities: [
      'What you delivered and who it was for.',
      'A technical decision you made and why.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'MariaDB'],
    isPlaceholder: true,
  },
];

export default experience;
