import { useEffect } from 'react';
import { getScroller } from '../utils/smoothScroll';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Keeps keyboard focus inside `containerRef` while `isActive`, locks page
 * scroll, closes on Escape, and restores focus to the previously focused
 * element on exit. Used by the project details dialog and the mobile menu.
 */
export const useFocusTrap = (containerRef, isActive, onClose) => {
  useEffect(() => {
    if (!isActive) return undefined;

    const container = containerRef.current;
    const previouslyFocused = document.activeElement;

    document.body.dataset.scrollLocked = 'true';

    // `overflow: hidden` alone is not enough while Lenis is driving: it runs
    // its own loop against the window and keeps scrolling the page behind the
    // dialog regardless of the body's overflow. It has to be told to stand
    // down and picked back up on close.
    getScroller()?.stop();

    const focusables = () => Array.from(container?.querySelectorAll(FOCUSABLE) ?? []);

    // Move focus into the dialog on open.
    const [first] = focusables();
    (first ?? container)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      delete document.body.dataset.scrollLocked;
      getScroller()?.start();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [containerRef, isActive, onClose]);
};

export default useFocusTrap;
