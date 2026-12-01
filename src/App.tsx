import React, { useEffect, useState, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import RepairRestoration from './components/RepairRestoration';
import TuningSetup from './components/TuningSetup';
import CustomCarving from './components/CustomCarving';
import WorldwideShipping from './components/WorldwideShipping';
import SpareParts from './components/SpareParts';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SaraswathiBackground from './components/SaraswathiBackground';

export type PageId =
  | 'home'
  | 'about'
  | 'veenai'
  | 'services'
  | 'repair-restoration'
  | 'tuning-setup'
  | 'custom-carving'
  | 'worldwide-shipping'
  | 'spare-parts'
  | 'gallery'
  | 'reviews'
  | 'contact';

const validPages: PageId[] = [
  'home',
  'about',
  'veenai',
  'services',
  'repair-restoration',
  'tuning-setup',
  'custom-carving',
  'worldwide-shipping',
  'spare-parts',
  'gallery',
  'reviews',
  'contact',
];

const getPageFromHash = (): PageId => {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  if (validPages.includes(hash)) return hash;
  if (hash === ('products' as unknown as PageId)) return 'veenai';
  if (hash === ('testimonials' as unknown as PageId)) return 'reviews';
  return 'home';
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 350);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About onNavigate={navigateTo} />;
      case 'veenai':
        return <Products onNavigate={navigateTo} />;
      case 'services':
        return <Services onNavigate={navigateTo} />;
      case 'repair-restoration':
        return <RepairRestoration onNavigate={navigateTo} />;
      case 'tuning-setup':
        return <TuningSetup onNavigate={navigateTo} />;
      case 'custom-carving':
        return <CustomCarving onNavigate={navigateTo} />;
      case 'worldwide-shipping':
        return <WorldwideShipping onNavigate={navigateTo} />;
      case 'spare-parts':
        return <SpareParts onNavigate={navigateTo} />;
      case 'gallery':
        return <Gallery />;
      case 'reviews':
        return <Testimonials />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return <Hero onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="app">
      {/* Subtle site-wide Saraswathi background artwork */}
      <SaraswathiBackground mode="global" />
      <div className="app-content">
        <Navbar currentPage={currentPage} onNavigate={navigateTo} />
        <main key={currentPage} className="page-view">
          {renderPage()}
        </main>
        <Footer onNavigate={navigateTo} />
      </div>

      {/* Scroll to top */}
      <button
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        onClick={scrollTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/917708364112"
        className="whatsapp-fab"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact on WhatsApp"
      >
        💬
      </a>
    </div>
  );
};

export default App;
