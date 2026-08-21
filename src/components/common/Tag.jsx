import React from 'react';
import { cx } from '../../utils/helpers';
import styles from './Tag.module.css';

/**
 * Compact label used for technologies and placeholder markers.
 * variant: 'default' | 'accent' | 'warning'
 */
export const Tag = ({ variant = 'default', className, children, ...rest }) => (
  <span className={cx(styles.tag, styles[variant], className)} {...rest}>
    {children}
  </span>
);

/** Visible marker for template content that still needs replacing. */
export const PlaceholderTag = () => (
  <Tag variant="warning" title="Template content — replace with your own">
    Placeholder
  </Tag>
);

export default Tag;
