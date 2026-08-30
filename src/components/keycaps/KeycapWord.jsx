import React from 'react';
import { motion, useTransform } from 'motion/react';
import Keycap from './Keycap';
import styles from './KeycapScene.module.css';

export const KeycapWord = ({ stage, progress, compact, reducedMotion }) => (
  <div className={styles.wordLayer} data-keycap-word={stage.word} aria-hidden="true">
    {stage.keys.map((keycap, index) => (
      <Keycap
        key={keycap.id}
        keycap={keycap}
        index={index}
        progress={progress}
        stage={stage}
        compact={compact}
        reducedMotion={reducedMotion}
      />
    ))}
  </div>
);

export const ImpactWord = ({ stage, progress }) => {
  const opacity = useTransform(
    progress,
    [stage.assembleStart, stage.arriveEnd, stage.holdEnd, stage.exitStart],
    [0, 0.13, 0.13, 0],
  );
  const scale = useTransform(
    progress,
    [stage.assembleStart, stage.arriveEnd, stage.holdEnd],
    [0.78, 1.08, 1],
  );

  return (
    <motion.span className={styles.impactWord} style={{ opacity, scale }} aria-hidden="true">
      {stage.impact}
    </motion.span>
  );
};

export default KeycapWord;
