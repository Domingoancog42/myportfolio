import React from 'react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import Icon from '../common/Icon';
import styles from './SocialLinks.module.css';

/** Contact channels plus location, rendered as a compact list of cards. */
export const SocialLinks = () => (
  <ul className={styles.list}>
    {socialLinks.map((link) => {
      const isExternal = link.href.startsWith('http');

      return (
        <li key={link.id}>
          <a
            href={link.href}
            className={styles.item}
            {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            <span className={styles.icon} aria-hidden="true">
              <Icon name={link.icon} size={17} />
            </span>
            <span className={styles.text}>
              <span className={styles.label}>{link.label}</span>
              <span className={styles.handle}>{link.handle}</span>
            </span>
            <Icon name={isExternal ? 'external' : 'arrowRight'} size={15} className={styles.chevron} />
          </a>
        </li>
      );
    })}

    {profile.location ? (
      <li>
        <div className={styles.item}>
          <span className={styles.icon} aria-hidden="true">
            <Icon name="mapPin" size={17} />
          </span>
          <span className={styles.text}>
            <span className={styles.label}>Location</span>
            <span className={styles.handle}>{profile.location}</span>
          </span>
        </div>
      </li>
    ) : null}
  </ul>
);

export default SocialLinks;
