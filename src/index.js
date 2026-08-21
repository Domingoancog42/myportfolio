import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/*
 * Fonts are self-hosted through @fontsource rather than linked from Google.
 * Two reasons: no third-party round-trip before first paint (which is what
 * causes the flash of fallback serif on a cold load), and the site keeps
 * working as a static bundle with no network dependency.
 *
 * Fraunces is imported from `full.css` — the build carrying every variation
 * axis, not just weight. The design leans on `opsz`, `SOFT` and `WONK`
 * (see --display-axes in styles/variables.css); the default `index.css`
 * ships weight only and would silently drop all three.
 */
import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/jetbrains-mono';

/* Lenis's own stylesheet — it sets the html/body height and scroll-behaviour
   rules the library needs while it is driving the page. */
import 'lenis/dist/lenis.css';

import './styles/variables.css';
import './styles/globals.css';
import './styles/animations.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
