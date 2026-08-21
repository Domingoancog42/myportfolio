import React, { useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import useFocusTrap from '../../hooks/useFocusTrap';
import { cx } from '../../utils/helpers';
import Icon from './Icon';
import styles from './Modal.module.css';

/**
 * Accessible dialog shell rendered into document.body.
 * Handles focus trapping, Escape, scroll locking and backdrop dismissal;
 * callers own everything inside.
 */
export const Modal = ({ isOpen, onClose, labelledBy, className, children }) => {
  const panelRef = useRef(null);

  useFocusTrap(panelRef, isOpen, onClose);

  const onBackdropClick = useCallback(
    (event) => {
      if (event.target === event.currentTarget) onClose?.();
    },
    [onClose]
  );

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.backdrop} onMouseDown={onBackdropClick} role="presentation">
      <div
        ref={panelRef}
        className={cx(styles.panel, className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
      >
        <button type="button" className={`${styles.close} tap-target`} onClick={onClose} aria-label="Close dialog">
          <Icon name="close" size={18} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
