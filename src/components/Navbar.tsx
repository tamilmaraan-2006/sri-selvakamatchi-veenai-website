import React, { useState, useEffect } from 'react';
import { PageId } from '../App';
import './Navbar.css';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks: { page: PageId; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About' },
    { page: 'veenai', label: 'Veenai' },
    { page: 'services', label: 'Services' },
    { page: 'gallery', label: 'Gallery' },
    { page: 'reviews', label: 'Reviews' },
    { page: 'contact', label: 'Contact' },
  ];

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <nav className={`navbar${scrolled || currentPage !== 'home' ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <a
          href="#home"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
        >
          <img
            src="/images/sri-selvakamatchi-logo.jpg"
            alt="Sri Selvakamatchi Veenai Logo"
            className="logo-icon"
            style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top', border: '1.5px solid var(--gold)' }}
          />
          <span className="logo-text">
            <span className="logo-main">Sri Selvakamatchi Veenai</span>
            <span className="logo-sub">Heritage Craft</span>
          </span>
        </a>

        <ul className={`navbar-links${menuOpen ? ' open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.page}>
              <button
                className={`nav-link${currentPage === link.page ? ' active' : ''}`}
                onClick={() => handleNav(link.page)}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button className="nav-cta" onClick={() => handleNav('contact')}>
              Order Now
            </button>
          </li>
        </ul>

        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;
