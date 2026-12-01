import React from 'react';
import { PageId } from '../App';
import './Footer.css';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const quickLinks: { page: PageId; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About Us' },
    { page: 'veenai', label: 'Veena Collection' },
    { page: 'gallery', label: 'Craftsmanship' },
    { page: 'services', label: 'Veena Care & Services' },
    { page: 'gallery', label: 'Gallery' },
    { page: 'contact', label: 'Contact Us' },
  ];

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-container">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/images/sri-selvakamatchi-logo.jpg"
                alt="Sri Selvakamatchi Veenai Logo"
                className="footer-logo-icon"
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top', border: '1.5px solid var(--gold)' }}
              />
              <span className="footer-logo-text">SRI SELVAKAMATCHI VEENAI</span>
            </div>
            <p className="footer-tagline">
              Preserving the Tradition of the Saraswati Veena.
            </p>
            <p className="footer-tagline" style={{ fontStyle: 'normal', marginBottom: '12px' }}>
              Explore traditional Veenas that celebrate the beauty of Indian classical music.
            </p>
            <p className="footer-tamil">ஸ்ரீ செல்வகாமாட்சி வீணை</p>
            <div className="footer-socials">
              <a href="https://wa.me/917708364112" className="social-pill" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
              <a href="tel:+917708364112" className="social-pill" aria-label="Phone">📞</a>
              <a href="mailto:sivakumar07112k3@gmail.com" className="social-pill" aria-label="Email">✉️</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={() => onNavigate(link.page)} className="footer-link">
                    › {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h4 className="footer-col-title">Our Veenas</h4>
            <ul className="footer-links">
              {[
                'Plain Ekaandam Veena',
                'Light-Carved Veena',
                'Full Deep-Carved Veena',
                'Joint / Travel Veena',
                'Madhura Veena',
              ].map((item) => (
                <li key={item}>
                  <button onClick={() => onNavigate('veenai')} className="footer-link">
                    › {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Information</h4>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <span>📍</span>
                <span>Vethavalli Street, Thanjavur, Tamil Nadu</span>
              </div>
              <div className="footer-contact-item">
                <span>📞</span>
                <a href="tel:+917708364112">7708364112</a>
              </div>
              <div className="footer-contact-item">
                <span>✉️</span>
                <a href="mailto:sivakumar07112k3@gmail.com">sivakumar07112k3@gmail.com</a>
              </div>
              <div className="footer-contact-item">
                <span>💬</span>
                <a href="https://wa.me/917708364112" target="_blank" rel="noreferrer">
                  WhatsApp: 7708364112
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © 2026 Sri Selvakamatchi Veenai. All Rights Reserved.
          </p>
          <p className="footer-credit">
            Preserving the Tradition of the Saraswati Veena
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
