import React from 'react';
import './ornaments.css';

const InkSplash = ({ className = '' }) => (
  <span className={`manga-ink-splash ${className}`.trim()} aria-hidden="true">
    <i /><i /><i /><i />
  </span>
);

export default InkSplash;
