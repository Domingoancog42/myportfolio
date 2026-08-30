const fract = (value) => value - Math.floor(value);

const stableRange = (seed, min, max) => {
  const unit = fract(Math.sin(seed * 12.9898) * 43758.5453);
  return min + unit * (max - min);
};

const makePose = (wordIndex, letterIndex, phase) => {
  const seed = (wordIndex + 1) * 101 + (letterIndex + 1) * 17 + phase * 389;
  const side = (letterIndex + wordIndex + phase) % 2 === 0 ? -1 : 1;

  return {
    x: side * stableRange(seed + 1, 230, 500),
    y: stableRange(seed + 2, -310, 310),
    z: stableRange(seed + 3, -150, 150),
    rotateX: stableRange(seed + 4, -42, 42),
    rotateY: stableRange(seed + 5, -52, 52),
    rotateZ: stableRange(seed + 6, -27, 27),
    scale: stableRange(seed + 7, 0.76, 1.16),
  };
};

const makeTargets = (lines) => lines.flatMap((line, row) => (
  line.split('').flatMap((letter, column) => (
    letter === ' ' ? [] : [{
      letter,
      column,
      columns: line.length,
      row,
      rows: lines.length,
    }]
  ))
));

const STAGES = [
  {
    word: 'SPECIALIZED IN',
    impact: 'SPECIALIZED IN!',
    desktopLines: ['SPECIALIZED', 'IN'],
    mobileLines: ['SPECI', 'ALIZED', 'IN'],
    inStart: 0,
    assembleStart: 0.02,
    arriveEnd: 0.1,
    holdEnd: 0.17,
    exitStart: 0.18,
    outEnd: 0.23,
    startsVisible: true,
  },
  {
    word: 'WEB DEVELOPMENT',
    impact: 'WEB DEVELOPMENT!',
    desktopLines: ['WEB', 'DEVELOPMENT'],
    mobileLines: ['WEB', 'DEVEL', 'OPMENT'],
    inStart: 0.18,
    assembleStart: 0.21,
    arriveEnd: 0.29,
    holdEnd: 0.36,
    exitStart: 0.37,
    outEnd: 0.42,
  },
  {
    word: 'SYSTEM DEVELOPMENT',
    impact: 'SYSTEM DEVELOPMENT!',
    desktopLines: ['SYSTEM', 'DEVELOPMENT'],
    mobileLines: ['SYSTEM', 'DEVEL', 'OPMENT'],
    inStart: 0.37,
    assembleStart: 0.4,
    arriveEnd: 0.48,
    holdEnd: 0.55,
    exitStart: 0.56,
    outEnd: 0.61,
  },
  {
    word: 'UI / UX',
    impact: 'UI / UX!',
    desktopLines: ['UI / UX'],
    mobileLines: ['UI / UX'],
    inStart: 0.56,
    assembleStart: 0.59,
    arriveEnd: 0.67,
    holdEnd: 0.74,
    exitStart: 0.75,
    outEnd: 0.8,
  },
  {
    word: 'DATABASE',
    impact: 'DATABASE!',
    desktopLines: ['DATABASE'],
    mobileLines: ['DATA', 'BASE'],
    inStart: 0.75,
    assembleStart: 0.78,
    arriveEnd: 0.87,
    holdEnd: 0.97,
    exitStart: 0.99,
    outEnd: 1,
    isFinal: true,
  },
];

export const KEYCAP_STAGES = STAGES.map((stage, wordIndex) => {
  const desktopTargets = makeTargets(stage.desktopLines);
  const mobileTargets = makeTargets(stage.mobileLines);

  return {
    ...stage,
    keys: desktopTargets.map((desktopTarget, letterIndex) => ({
      id: `${stage.word}-${letterIndex}`,
      letter: desktopTarget.letter,
      targetDesktop: desktopTarget,
      targetMobile: mobileTargets[letterIndex],
      start: makePose(wordIndex, letterIndex, 0),
      exit: stage.isFinal
        ? { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 }
        : makePose(wordIndex, letterIndex, 1),
    })),
  };
});
