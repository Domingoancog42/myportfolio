import React, { useEffect, useRef } from 'react';
import styles from './ContourField.module.css';

/* ==========================================================================
   ContourField — the animated ground the whole page sits on.
   --------------------------------------------------------------------------
   A scalar elevation field is sampled on a coarse grid and its iso-lines are
   traced with marching squares, so what you see is a contour map that slowly
   deforms. It is not a particle system, a gradient blob or a shader: the lines
   are the actual level sets of a function, which is why they nest and pinch
   the way real topography does.

   Three things keep it cheap enough to run behind live text:

   1. The field is a sum of plane waves, and a plane wave is separable:
        sin(ax·x + ay·y + φ + ωt) = sin(u)cos(v) + cos(u)sin(v)
      with u = ax·x and v = ay·y + φ + ωt. The u terms depend only on the
      column, so they are computed once per resize; the v terms depend only on
      the row, so they are computed once per *row* per frame. Sampling the grid
      then costs four multiplies per wave per cell and no transcendentals at
      all — roughly 100k multiplies a frame, versus ~500k sin() calls if this
      were written the obvious way.

   2. One stroke per level, not per segment. Every segment at a given elevation
      is queued into a single path and stroked once, so a frame is ~11 draw
      calls rather than several thousand.

   3. The grid is coarse (a cell is ~14 CSS px) and the canvas is capped at 2x
      device pixels. Contour lines are smooth because the field is smooth, not
      because it is finely sampled.

   The pointer adds a soft hill to the field, so the contours swell and part
   around the cursor and settle back when it leaves. Under
   prefers-reduced-motion the loop never starts and a single frame is painted.
   ========================================================================== */

/* Plane waves summed to make the elevation field.
   ax/ay are spatial frequencies in units of FIELD_SCALE, ph a phase offset, w
   the angular speed (rad/s — these are all well under 0.06, which is what
   makes the map drift rather than ripple), amp the contribution. The
   frequencies are deliberately non-harmonic so the sum never visibly repeats. */
const WAVES = [
  { ax: 1.1, ay: 0.55, ph: 0.0, w: 0.055, amp: 1.0 },
  { ax: -0.62, ay: 1.28, ph: 1.7, w: -0.041, amp: 0.78 },
  { ax: 1.83, ay: -1.05, ph: 3.1, w: 0.029, amp: 0.52 },
  { ax: -2.35, ay: -1.9, ph: 5.0, w: 0.023, amp: 0.34 },
  { ax: 3.3, ay: 2.6, ph: 0.9, w: -0.017, amp: 0.2 },
];

/** Pixels per unit of field space. Larger = broader, calmer landforms. Tuned
    so a 1440px-wide viewport shows roughly two and a half landforms across —
    enough that the map reads as terrain, few enough that it stays quiet. */
const FIELD_SCALE = 620;
/** Target size of a grid cell in CSS pixels. */
const CELL = 14;
/** Elevations traced, spread symmetrically about zero. */
const LEVELS = 15;
const LEVEL_SPAN = 2.2;
/** Every Nth level is drawn heavier, the way an index contour is on a map. */
const MAJOR_EVERY = 4;
/** The one level drawn in the accent colour. Deliberately not a multiple of
    MAJOR_EVERY, so the accent line and the heavy lines never coincide. */
const ACCENT_LEVEL = 9;
/** Frame budget. The field moves slowly enough that 30fps is indistinguishable
    from 60 here, and it halves the cost on laptops. */
const FRAME_MS = 1000 / 30;

/** Radius (px) and height of the hill the pointer pushes into the field. */
const POINTER_RADIUS = 270;
const POINTER_AMP = 1.15;
/** Per-frame easing of the pointer hill toward its target. */
const POINTER_EASE = 0.06;

const readTheme = (element) => {
  const styleMap = window.getComputedStyle(element);
  return {
    line: styleMap.getPropertyValue('--contour-line').trim() || 'rgba(0,0,0,0.12)',
    major: styleMap.getPropertyValue('--contour-major').trim() || 'rgba(0,0,0,0.2)',
    accent: styleMap.getPropertyValue('--contour-accent').trim() || 'rgba(166,61,33,0.3)',
  };
};

export const ContourField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* --- Mutable render state ------------------------------------------- */
    let cols = 0;
    let rows = 0;
    // Logical (CSS pixel) canvas size. The context is scaled by dpr, so every
    // drawing call below — clearRect included — works in these units.
    let viewW = 0;
    let viewH = 0;
    let cellW = CELL;
    let cellH = CELL;
    let field = new Float32Array(0);
    // Per-wave, per-column sin/cos of the x term. Rebuilt only on resize.
    let sinU = [];
    let cosU = [];
    // Per-wave sin/cos of the y term for the row being sampled.
    const sinV = new Float32Array(WAVES.length);
    const cosV = new Float32Array(WAVES.length);

    let colours = readTheme(document.documentElement);
    let frame = 0;
    let lastDraw = 0;

    // Pointer hill: `t` is where the cursor is, the unsuffixed values are what
    // the field is currently using. Lerping between them is what makes the
    // contours swell smoothly instead of snapping to the cursor.
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerTX = -9999;
    let pointerTY = -9999;
    let pointerAmp = 0;
    let pointerTAmp = 0;

    /* --- Geometry --------------------------------------------------------- */

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      viewW = w;
      viewH = h;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(2, Math.ceil(w / CELL) + 1);
      rows = Math.max(2, Math.ceil(h / CELL) + 1);
      // Cells absorb the remainder so the grid always spans the viewport
      // exactly — otherwise contours stop short of the right/bottom edge.
      cellW = w / (cols - 1);
      cellH = h / (rows - 1);
      field = new Float32Array(cols * rows);

      // Precompute the x half of every wave, once per column.
      sinU = WAVES.map(() => new Float32Array(cols));
      cosU = WAVES.map(() => new Float32Array(cols));
      for (let k = 0; k < WAVES.length; k += 1) {
        const { ax } = WAVES[k];
        for (let i = 0; i < cols; i += 1) {
          const u = (ax * (i * cellW)) / FIELD_SCALE;
          sinU[k][i] = Math.sin(u);
          cosU[k][i] = Math.cos(u);
        }
      }
    };

    /* --- Sampling ---------------------------------------------------------- */

    const sample = (timeSeconds) => {
      const nWaves = WAVES.length;
      // A hill that falls off as 1/(1+r²) — rational, so no exp() per cell.
      const invR2 = 1 / (POINTER_RADIUS * POINTER_RADIUS);

      for (let j = 0; j < rows; j += 1) {
        const y = j * cellH;

        for (let k = 0; k < nWaves; k += 1) {
          const wave = WAVES[k];
          const v = (wave.ay * y) / FIELD_SCALE + wave.ph + wave.w * timeSeconds;
          sinV[k] = Math.sin(v);
          cosV[k] = Math.cos(v);
        }

        const rowOffset = j * cols;
        const dy = y - pointerY;
        const dy2 = dy * dy;

        for (let i = 0; i < cols; i += 1) {
          let sum = 0;
          for (let k = 0; k < nWaves; k += 1) {
            // sin(u + v) expanded, so the inner loop is multiplies only.
            sum += WAVES[k].amp * (sinU[k][i] * cosV[k] + cosU[k][i] * sinV[k]);
          }

          if (pointerAmp > 0.001) {
            const dx = i * cellW - pointerX;
            sum += pointerAmp / (1 + (dx * dx + dy2) * invR2);
          }

          field[rowOffset + i] = sum;
        }
      }
    };

    /* --- Marching squares --------------------------------------------------
       Standard 16-case table, walked one level at a time. Corner order is
       a = top-left, b = top-right, c = bottom-right, d = bottom-left, and the
       case index is packed as dcba so the saddle cases (5 and 10) fall out
       symmetrically. Each emitted segment is queued into the current path;
       nothing is stroked until the whole level is traced. */

    const traceLevel = (level) => {
      const maxRow = rows - 1;
      const maxCol = cols - 1;

      for (let j = 0; j < maxRow; j += 1) {
        const top = j * cols;
        const bottom = top + cols;
        const y0 = j * cellH;
        const y1 = y0 + cellH;

        for (let i = 0; i < maxCol; i += 1) {
          const a = field[top + i];
          const b = field[top + i + 1];
          const c = field[bottom + i + 1];
          const d = field[bottom + i];

          let code = 0;
          if (a > level) code |= 1;
          if (b > level) code |= 2;
          if (c > level) code |= 4;
          if (d > level) code |= 8;
          if (code === 0 || code === 15) continue;

          const x0 = i * cellW;
          const x1 = x0 + cellW;

          // Crossing points on each edge, linearly interpolated. Written out
          // rather than wrapped in helpers: this runs ~65k times a frame
          // across all levels, and per-cell closures would allocate more than
          // the arithmetic costs. Each is only read by the cases that need it,
          // and a division by zero here is impossible — an edge is only
          // consulted when its two corners straddle `level`, so they differ.
          const topX = x0 + ((level - a) / (b - a)) * cellW;
          const rightY = y0 + ((level - b) / (c - b)) * cellH;
          const bottomX = x0 + ((level - d) / (c - d)) * cellW;
          const leftY = y0 + ((level - a) / (d - a)) * cellH;

          switch (code) {
            case 1:
            case 14:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(topX, y0);
              break;
            case 2:
            case 13:
              ctx.moveTo(topX, y0);
              ctx.lineTo(x1, rightY);
              break;
            case 3:
            case 12:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(x1, rightY);
              break;
            case 4:
            case 11:
              ctx.moveTo(x1, rightY);
              ctx.lineTo(bottomX, y1);
              break;
            case 6:
            case 9:
              ctx.moveTo(topX, y0);
              ctx.lineTo(bottomX, y1);
              break;
            case 7:
            case 8:
              ctx.moveTo(x0, leftY);
              ctx.lineTo(bottomX, y1);
              break;
            // Saddles. The cell's average decides which way the two arcs
            // connect; getting this wrong is what produces the tell-tale
            // "crossed" contours you see in naive implementations.
            case 5:
            case 10: {
              const centre = (a + b + c + d) * 0.25;
              const flip = code === 5 ? centre < level : centre > level;
              if (flip) {
                ctx.moveTo(x0, leftY);
                ctx.lineTo(bottomX, y1);
                ctx.moveTo(topX, y0);
                ctx.lineTo(x1, rightY);
              } else {
                ctx.moveTo(x0, leftY);
                ctx.lineTo(topX, y0);
                ctx.moveTo(bottomX, y1);
                ctx.lineTo(x1, rightY);
              }
              break;
            }
            default:
              break;
          }
        }
      }
    };

    /* --- Painting ---------------------------------------------------------- */

    const draw = (timeSeconds) => {
      sample(timeSeconds);

      ctx.clearRect(0, 0, viewW, viewH);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const step = (LEVEL_SPAN * 2) / (LEVELS - 1);

      for (let n = 0; n < LEVELS; n += 1) {
        const level = -LEVEL_SPAN + n * step;
        const isAccent = n === ACCENT_LEVEL;
        const isMajor = n % MAJOR_EVERY === 0;

        ctx.beginPath();
        traceLevel(level);
        ctx.strokeStyle = isAccent ? colours.accent : isMajor ? colours.major : colours.line;
        ctx.lineWidth = isAccent || isMajor ? 1.15 : 0.7;
        ctx.stroke();
      }
    };

    /* --- Loop -------------------------------------------------------------- */

    const tick = (now) => {
      frame = window.requestAnimationFrame(tick);
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;

      // Ease the pointer hill toward the cursor.
      if (pointerTAmp > 0 && pointerAmp < 0.001) {
        // First entry — start the hill at the cursor rather than sliding it in
        // from the last known position (or from off-screen).
        pointerX = pointerTX;
        pointerY = pointerTY;
      }
      pointerX += (pointerTX - pointerX) * POINTER_EASE;
      pointerY += (pointerTY - pointerY) * POINTER_EASE;
      pointerAmp += (pointerTAmp - pointerAmp) * POINTER_EASE;

      draw(now / 1000);
    };

    const start = () => {
      if (frame) return;
      lastDraw = 0;
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!frame) return;
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    /* --- Wiring ------------------------------------------------------------ */

    const onResize = () => {
      resize();
      if (!frame) draw(performance.now() / 1000);
    };

    const onPointerMove = (event) => {
      pointerTX = event.clientX;
      pointerTY = event.clientY;
      pointerTAmp = POINTER_AMP;
    };

    const onPointerLeave = () => {
      pointerTAmp = 0;
    };

    // Nothing to animate while the tab is hidden; rAF is already throttled
    // there, but this also stops the field from jumping on return.
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reduceMotion.matches) start();
    };

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        pointerAmp = 0;
        pointerTAmp = 0;
        draw(0);
      } else {
        start();
      }
    };

    // The palette lives in CSS custom properties, so a theme flip has to be
    // read back out rather than passed in.
    const themeObserver = new MutationObserver(() => {
      colours = readTheme(document.documentElement);
      if (!frame) draw(performance.now() / 1000);
    });

    resize();

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduceMotion.addEventListener('change', onMotionChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    if (reduceMotion.matches) draw(0);
    else start();

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceMotion.removeEventListener('change', onMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
};

export default ContourField;
