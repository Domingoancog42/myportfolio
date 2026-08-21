import React, { useEffect, useState } from 'react';

export const MangaLoader = ({ onComplete }) => {
  const [stage, setStage] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(1), 250),
      window.setTimeout(() => setStage(2), 800),
      window.setTimeout(() => setStage(3), 1350),
      window.setTimeout(() => setLeaving(true), 2050),
      window.setTimeout(() => { try { window.sessionStorage.setItem('da-manga-intro-seen', 'true'); } catch {} onComplete(); }, 2470),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete]);
  return <div className={`manga-loader stage-${stage}${leaving ? ' leaving' : ''}`} role="status" aria-live="polite"><div className="loader-chapter"><span>CHAPTER 00</span><strong>THE DEVELOPER</strong>{stage >= 2 && <b>DOMINGO E. ANCOG JR.</b>}</div><div className="page-flash" aria-hidden="true" /></div>;
};

export default MangaLoader;
