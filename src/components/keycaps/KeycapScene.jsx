import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { KEYCAP_STAGES } from './keycapData';
import KeycapWord, { ImpactWord } from './KeycapWord';
import styles from './KeycapScene.module.css';

const useCompactLayout = () => {
  const [compact, setCompact] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 950px)').matches
  ));

  useEffect(() => {
    const media = window.matchMedia('(max-width: 950px)');
    const update = () => setCompact(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return compact;
};

export const KeycapScene = () => {
  const sectionRef = useRef(null);
  const compact = useCompactLayout();
  const reducedMotion = Boolean(useReducedMotion());
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, { stiffness: 140, damping: 24, mass: 0.3 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 140, damping: 24, mass: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: reducedMotion ? 1000 : 115,
    damping: reducedMotion ? 100 : 28,
    mass: 0.24,
    restDelta: 0.0005,
  });

  const backgroundY = useTransform(progress, [0, 1], reducedMotion ? [0, 0] : [-55, 85]);
  const speedLineScale = useTransform(
    progress,
    [0, 0.1, 0.18, 0.29, 0.37, 0.48, 0.56, 0.67, 0.75, 0.87, 1],
    reducedMotion
      ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
      : [0.88, 1.1, 0.9, 1.08, 0.9, 1.08, 0.9, 1.08, 0.9, 1.12, 1],
  );
  const cameraScale = useTransform(
    progress,
    [0, 0.1, 0.18, 0.29, 0.37, 0.48, 0.56, 0.67, 0.75, 0.87, 1],
    reducedMotion
      ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
      : [0.9, 1.04, 0.93, 1.035, 0.93, 1.035, 0.93, 1.035, 0.93, 1.045, 1.02],
  );
  const subtitleOpacity = useTransform(progress, [0.86, 0.94, 1], [0, 1, 1]);
  const subtitleY = useTransform(progress, [0.86, 0.94], reducedMotion ? [0, 0] : [18, 0]);

  const handlePointerMove = (event) => {
    if (compact || reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    cursorX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 16);
    cursorY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  };

  const resetPointer = () => {
    cursorX.set(0);
    cursorY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.scrollSection}
      aria-labelledby="keycap-scene-title"
      data-scroll-driven="true"
    >
      <div
        className={styles.stickyScene}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <motion.div className={styles.halftoneField} style={{ y: backgroundY }} aria-hidden="true" />
        <motion.div className={styles.speedLines} style={{ scale: speedLineScale }} aria-hidden="true" />

        <header className={styles.sceneHeader}>
          <h2 id="keycap-scene-title">01 / SPECIALIZATIONS</h2>
        </header>

        <div className={styles.impactLayer}>
          {KEYCAP_STAGES.map((stage) => (
            <ImpactWord key={stage.word} stage={stage} progress={progress} />
          ))}
        </div>

        <motion.div
          className={styles.camera}
          style={{ x: smoothCursorX, y: smoothCursorY, scale: cameraScale }}
        >
          {KEYCAP_STAGES.map((stage) => (
            <KeycapWord
              key={stage.word}
              stage={stage}
              progress={progress}
              compact={compact}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>

        <div className={styles.sceneFooter}>
          <p>SCROLL THROUGH SPECIALIZATIONS <span aria-hidden="true">↓</span></p>
          <motion.p className={styles.subtitle} style={{ opacity: subtitleOpacity, y: subtitleY }}>
            BUILDING COMPLETE DIGITAL EXPERIENCES.
          </motion.p>
        </div>

        <div className={styles.progressRail} aria-hidden="true">
          <motion.span style={{ scaleY: progress }} />
        </div>
      </div>
    </section>
  );
};

export default KeycapScene;
