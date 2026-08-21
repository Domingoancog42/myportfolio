/* ==========================================================================
   Smooth-scroll registry.
   --------------------------------------------------------------------------
   Lenis takes over the scroll position, which means `window.scrollTo` no
   longer does what it says: Lenis is running its own animation loop and will
   overwrite the jump on the next frame. Anything that wants to move the page
   has to ask Lenis instead.

   The instance is created by `useSmoothScroll` inside a component, but
   `scrollToSection` in utils/helpers is a plain function called from event
   handlers all over the tree. This tiny registry is the seam between them —
   one module-level slot, set on mount and cleared on unmount, so callers can
   ask for the scroller without threading it through props or context.

   When the slot is empty (reduced motion, touch devices, before mount, or in
   tests) callers fall back to the native scroll, which is the correct
   behaviour in every one of those cases.
   ========================================================================== */

let scroller = null;

/** Called by useSmoothScroll. Pass null on teardown. */
export const setScroller = (instance) => {
  scroller = instance;
};

/** The active Lenis instance, or null when the page scrolls natively. */
export const getScroller = () => scroller;
