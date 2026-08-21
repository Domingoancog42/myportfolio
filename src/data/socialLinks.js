/* ==========================================================================
   Social / external links.

   ⚠️ The GitHub and LinkedIn entries below are PLACEHOLDERS. They previously
   pointed at the profiles of the person this template was set up for — those
   have been removed rather than left in place, because publishing the site
   with them would send visitors to someone else's accounts under this name.
   Replace both `href` and `handle` before deploying, or set `primary: false`
   to drop a network from the site entirely.

   `icon` maps to a key in components/common/Icon.jsx.
   ========================================================================== */

import { profile } from './profile';

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    icon: 'github',
    href: 'https://github.com/your-username', // replace
    handle: '@your-username', // replace
    primary: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/your-profile/', // replace
    handle: '/in/your-profile', // replace
    primary: true,
  },
  {
    id: 'email',
    label: 'Email',
    icon: 'mail',
    href: `mailto:${profile.email}`,
    handle: profile.email,
    primary: false,
  },
];

/** Icon-only links used in the masthead colophon and the footer. */
export const primarySocialLinks = socialLinks.filter((link) => link.primary);

export const findSocialLink = (id) => socialLinks.find((link) => link.id === id) ?? null;

export default socialLinks;
