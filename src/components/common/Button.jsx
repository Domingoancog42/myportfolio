import React from 'react';
import { cx } from '../../utils/helpers';
import Icon from './Icon';
import styles from './Button.module.css';

/**
 * The single button primitive for the site.
 *
 * Renders a <button> by default, or an <a> when `href` is supplied. External
 * links (http/mailto) automatically get rel/target and a trailing icon.
 *
 * variant: 'primary' | 'secondary'
 * size:    'md' | 'sm'
 */
export const Button = ({
  href,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  className,
  children,
  ...rest
}) => {
  const classes = cx(styles.button, styles[variant], styles[size], className);

  const content = (
    <>
      {iconLeft ? <Icon name={iconLeft} size={16} className={styles.icon} /> : null}
      <span>{children}</span>
      {iconRight ? <Icon name={iconRight} size={16} className={styles.icon} /> : null}
    </>
  );

  if (href) {
    const isExternal = /^(https?:|mailto:)/.test(href);

    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
};

export default Button;
