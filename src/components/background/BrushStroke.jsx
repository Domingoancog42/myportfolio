import React from 'react';
import './ornaments.css';

const BrushStroke = ({ className = '' }) => (
  <span className={`manga-brush-stroke ${className}`.trim()} aria-hidden="true" />
);

export default BrushStroke;
