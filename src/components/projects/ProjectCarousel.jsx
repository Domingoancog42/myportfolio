import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../../utils/helpers';
import ProjectCard from './ProjectCard';
import styles from './ProjectCarousel.module.css';

/* ==========================================================================
   Works carousel
   --------------------------------------------------------------------------
   The cards sit in a real 3D space rather than a flat slider: the track is a
   `preserve-3d` context and each card is pushed back along Z and turned on Y
   in proportion to how far it is from the front. Two consequences worth
   knowing, because they are what the implementation is shaped around:

   1. There is no z-index anywhere in here. Inside a preserve-3d context the
      browser paints by actual 3D position, so the stacking sorts itself out —
      including mid-drag, when the card you are pulling forward has to cross in
      front of the one it is replacing. A z-index version has to recompute the
      order on every frame and still pops at the crossover.

   2. The position is a *fraction*, not an index. `--active` is a number on the
      track, and each card derives its own offset from it in CSS. During a drag
      it is written straight to the element as a decimal, so the whole
      arrangement follows the pointer continuously without React re-rendering
      a single card.
   ========================================================================== */

/** How many cards either side stay interactive. Beyond this they have faded to
    nothing anyway — see the opacity falloff in the stylesheet. */
const NEIGHBOURS = 2;

/** Pointer travel (px) before a drag commits to an axis. */
const AXIS_THRESHOLD = 8;

/** Fallback if the custom property cannot be read; matches the stylesheet. */
const FALLBACK_SPACING = 0.62;

/**
 * Pixels of pointer travel that equal one card.
 *
 * The lateral step is declared in the stylesheet (`--slide-spacing`) and
 * changes at the mobile breakpoint, so it is read from the computed style
 * rather than kept as a constant here. A hard-coded copy would be correct on
 * desktop and overshoot every swipe on a phone.
 */
const stepSize = (track) => {
  const slide = track?.firstElementChild;
  if (!slide) return 320 * FALLBACK_SPACING;

  const declared = parseFloat(getComputedStyle(track).getPropertyValue('--slide-spacing'));
  const spacing = Number.isFinite(declared) ? declared : FALLBACK_SPACING;

  return slide.offsetWidth * spacing;
};

export const ProjectCarousel = ({ projects, onOpenDetails }) => {
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);
  const dragRef = useRef(null);

  const count = projects.length;

  /* Writes the track's position directly. Everything that moves the carousel
     goes through here, so the DOM and the React state can never disagree —
     including the case where the drag lands back on the card it started on and
     `setActive` is a no-op, leaving a stale decimal on the element. */
  const settle = useCallback((value) => {
    trackRef.current?.style.setProperty('--active', String(value));
  }, []);

  const goTo = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(count - 1, next));
      setActive(clamped);
      settle(clamped);
    },
    [count, settle]
  );

  // The filter can swap the list underneath us; start from the front again.
  useEffect(() => {
    setActive(0);
    settle(0);
  }, [projects, settle]);

  useEffect(() => {
    settle(active);
  }, [active, settle]);

  /* --- Drag ---------------------------------------------------------------
     `touch-action: pan-y` on the viewport lets the browser keep vertical
     scrolling for itself and hand us horizontal gestures, so a swipe down the
     page still scrolls the page. The axis check below is for the mouse, which
     gets no such treatment. */

  const onPointerDown = (event) => {
    if (event.button !== 0) return;

    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      // Measured once per drag, so a resize or an orientation change between
      // gestures is always accounted for.
      step: stepSize(trackRef.current),
      axis: null,
    };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;

    if (!drag.axis) {
      if (Math.abs(dx) < AXIS_THRESHOLD && Math.abs(dy) < AXIS_THRESHOLD) return;

      // A mostly-vertical gesture is a page scroll, not a carousel drag.
      if (Math.abs(dy) >= Math.abs(dx)) {
        dragRef.current = null;
        return;
      }

      drag.axis = 'x';
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }

    settle(active - dx / drag.step);
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;

    if (drag.axis !== 'x') return;
    setIsDragging(false);
    goTo(Math.round(active - (event.clientX - drag.x) / drag.step));
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(active - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(active + 1);
    }
  };

  if (count === 0) {
    return <p className={styles.empty}>No projects in this category yet.</p>;
  }

  const current = projects[Math.min(active, count - 1)];

  return (
    // Arrow keys are handled here when focus is inside the current card.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      className={styles.carousel}
      // The label is what makes this a `region`, and `aria-roledescription` is
      // only honoured on an element that has a role — without the label this
      // would be a generic <div> as far as assistive tech is concerned, and
      // the "carousel" description would be silently dropped.
      aria-label="Project gallery"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.viewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <ul className={cx(styles.track, isDragging && styles.dragging)} ref={trackRef}>
          {projects.map((project, index) => {
            const isActive = index === active;
            const isNear = Math.abs(index - active) <= NEIGHBOURS;

            return (
              <li
                key={project.id}
                className={cx(styles.slide, isActive && styles.current)}
                style={{ '--index': String(index) }}
              >
                {/* `inert` takes the card out of the tab order and the
                    accessibility tree while it is not the front one, so a
                    keyboard user never lands on a control they cannot see.
                    Dragging or clicking a nearby card still changes the
                    front project. */}
                <div className={styles.plate} inert={!isActive || undefined}>
                  <ProjectCard project={project} onOpenDetails={onOpenDetails} />
                </div>

                {/* A mouse affordance only: clicking a card behind brings it
                    forward. Kept out of the tab order and the a11y tree
                    because the folio buttons already expose the same jump,
                    with a real label. */}
                {!isActive && isNear ? (
                  <button
                    type="button"
                    className={styles.bring}
                    onClick={() => goTo(index)}
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {`Project ${active + 1} of ${count}: ${current.title}`}
      </p>
    </section>
  );
};

export default ProjectCarousel;
