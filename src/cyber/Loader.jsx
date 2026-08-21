import React, { useEffect, useState } from 'react';

const steps = ['> INITIALIZING SYSTEM...', '> LOADING DEVELOPER PROFILE...', '> CONNECTING MODULES...', '> ACCESS GRANTED_'];

export const Loader = ({ onComplete }) => {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [showIdentity, setShowIdentity] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const timers = steps.map((_, index) => window.setTimeout(() => setVisibleSteps(index + 1), 260 + index * 430));
    timers.push(window.setTimeout(() => setShowIdentity(true), 2100));
    timers.push(window.setTimeout(() => { setLeaving(true); try { window.sessionStorage.setItem('da-portfolio-intro-seen', 'true'); } catch {} }, 3000));
    timers.push(window.setTimeout(onComplete, 3500));
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete]);
  return <div className={`system-loader${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite"><div className="loader-box"><div className="loader-label">DA.OS / BOOT_SEQUENCE</div><div className="loader-lines">{steps.slice(0, visibleSteps).map((step) => <p key={step}>{step}</p>)}{!showIdentity && <span className="terminal-cursor" aria-hidden="true" />}</div>{showIdentity && <div className="loader-identity"><strong>DOMINGO E. ANCOG JR.</strong><span>WEB &amp; SYSTEM DEVELOPER</span></div>}</div></div>;
};

export default Loader;
