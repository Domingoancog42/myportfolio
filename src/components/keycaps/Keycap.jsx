import React from 'react';
import { motion, useTransform } from 'motion/react';
import styles from './KeycapScene.module.css';

const keyframeTimes = (stage, index) => {
  const stagger = index * 0.0015;
  return [
    stage.inStart,
    stage.assembleStart + stagger,
    stage.arriveEnd + stagger,
    stage.holdEnd,
    stage.exitStart,
    stage.outEnd,
  ];
};

export const Keycap = ({ keycap, index, progress, stage, compact, reducedMotion }) => {
  const times = keyframeTimes(stage, index);
  const distanceScale = compact ? 0.5 : 1;
  const start = reducedMotion
    ? { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 }
    : keycap.start;
  const exit = reducedMotion
    ? { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 }
    : keycap.exit;

  const x = useTransform(progress, times, [start.x * distanceScale, start.x * distanceScale, 0, 0, 0, exit.x * distanceScale]);
  const y = useTransform(progress, times, [start.y * distanceScale, start.y * distanceScale, 0, 0, 0, exit.y * distanceScale]);
  const z = useTransform(progress, times, [start.z * distanceScale, start.z * distanceScale, 0, 0, 0, exit.z * distanceScale]);
  const rotateX = useTransform(progress, times, [start.rotateX, start.rotateX, 0, 0, 0, exit.rotateX]);
  const rotateY = useTransform(progress, times, [start.rotateY, start.rotateY, 0, 0, 0, exit.rotateY]);
  const rotateZ = useTransform(progress, times, [start.rotateZ, start.rotateZ, 0, 0, 0, exit.rotateZ]);
  const scale = useTransform(progress, times, [start.scale, start.scale, 1, 1, 1, exit.scale]);
  const opacity = useTransform(
    progress,
    [stage.inStart, stage.assembleStart, stage.holdEnd, stage.exitStart, stage.outEnd],
    [stage.startsVisible ? 1 : 0, 1, 1, 1, stage.isFinal ? 1 : 0],
  );

  const arrival = times[2];
  const scaleY = useTransform(
    progress,
    [times[1], arrival, arrival + 0.01, arrival + 0.025, stage.holdEnd],
    reducedMotion ? [1, 1, 1, 1, 1] : [1, 1, 0.91, 1, 1],
  );

  const target = compact ? keycap.targetMobile : keycap.targetDesktop;
  const columnSlot = target.column - (target.columns - 1) / 2;
  const rowSlot = target.row - (target.rows - 1) / 2;
  const targetGap = compact ? 48 : 76;
  const rowGap = compact ? 68 : 104;
  const isAccent = index === 0 || (stage.isFinal && index === stage.keys.length - 1);

  return (
    <span
      className={styles.keycapAnchor}
      style={{
        left: `calc(50% + ${columnSlot * targetGap}px)`,
        top: `calc(50% + ${rowSlot * rowGap}px)`,
      }}
    >
      <motion.span
        className={styles.keycapMotion}
        style={{ x, y, z, rotateX, rotateY, rotateZ, scale, scaleY, opacity }}
      >
        <span
          className={`${styles.keycap}${isAccent ? ` ${styles.keycapAccent}` : ''}`}
          data-keycap={keycap.letter}
        >
          <span className={styles.keycapLegend}>{keycap.letter}</span>
        </span>
      </motion.span>
    </span>
  );
};

export default Keycap;
