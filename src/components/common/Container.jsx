import React from 'react';
import { cx } from '../../utils/helpers';
import styles from './Container.module.css';

/** Centres content at the shared max width and applies the page gutter. */
export const Container = ({ className, children, ...rest }) => (
  <div className={cx(styles.container, className)} {...rest}>
    {children}
  </div>
);

export default Container;
