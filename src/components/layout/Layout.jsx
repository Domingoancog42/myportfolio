import React from 'react';
import useActiveSection from '../../hooks/useActiveSection';
import useSmoothScroll from '../../hooks/useSmoothScroll';
import { OBSERVED_SECTION_IDS } from '../../utils/constants';
import Backdrop from '../backdrop/Backdrop';
import ScrollToTop from '../common/ScrollToTop';
import Navbar from './Navbar';
import Spine from './Spine';
import Footer from './Footer';

/**
 * Page chrome.
 *
 * The order here is the paint order: the backdrop is the fixed ground
 * everything else sits on, then the gutters, then the text block. `Backdrop`
 * comes first in the DOM rather than being positioned behind with a negative
 * z-index — see the stacking block in styles/globals.css.
 */
export const Layout = ({ children }) => {
  const activeSection = useActiveSection(OBSERVED_SECTION_IDS);

  useSmoothScroll();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Backdrop />

      <Spine />

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="site-main">
        {children}
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Layout;
