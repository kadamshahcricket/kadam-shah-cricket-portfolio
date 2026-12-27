import { Outlet } from 'react-router';
import { useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import PageMetadata from '../components/PageMetadata';

function MainLayout() {
  const mainRef = useRef(null);

  return (
    <div className="portfolio">
      <Navbar />
      <PageMetadata />
      <ScrollToTop mainRef={mainRef} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
