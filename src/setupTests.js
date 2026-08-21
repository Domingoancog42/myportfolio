// jest-dom adds custom matchers for asserting on DOM nodes, e.g.
// expect(element).toHaveTextContent(/react/i)
// https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

/* ==========================================================================
   jsdom gaps
   --------------------------------------------------------------------------
   jsdom implements the DOM, not the rendering engine, so a handful of browser
   APIs this site relies on simply do not exist there. They are stubbed once
   here rather than per test file, because they are properties of the test
   *environment* — every suite that renders the app needs all of them, and a
   test that has to remember to install its own polyfills will eventually
   forget.

   Each stub is the minimum that keeps the component under test on its normal
   code path; none of them fake behaviour a test might then assert on.
   ========================================================================== */

// Read by useTheme, useSmoothScroll, ContourField and prefersReducedMotion.
// `matches: false` means tests run as a fine-pointer, no-reduced-motion,
// light-theme browser — the fullest code path.
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}

// Drives every scroll reveal (useReveal) and Motion's `whileInView`.
if (typeof global.IntersectionObserver === 'undefined') {
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  };
}

// Lenis constructs one on init and throws without it, which takes the whole
// app render down with it.
if (typeof global.ResizeObserver === 'undefined') {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

/*
 * ContourField asks for a 2D context and bails out cleanly when it gets null —
 * which is already the right behaviour here, since there is nothing to paint
 * on. Left to itself, though, jsdom answers by printing a multi-line "Not
 * implemented" stack to the console on every render, burying real failures.
 * Returning null explicitly keeps the component on its intended path and the
 * output readable.
 */
HTMLCanvasElement.prototype.getContext = () => null;
