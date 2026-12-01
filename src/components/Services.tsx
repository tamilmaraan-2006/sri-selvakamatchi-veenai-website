import React from 'react';
import { PageId } from '../App';
import { services } from '../data/products';
import './Services.css';

interface ServicesProps {
  onNavigate: (page: PageId) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section id="services" className="services">
      <div className="services-container">
        <p className="section-eyebrow">What We Offer</p>
        <h2 className="section-title">Our Services</h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="section-subtitle">
          Beyond crafting instruments — we support every step of your musical journey.
        </p>

        <div className="services-grid">
          {services.map((s, i) => {
            const targetPage: PageId | null =
              s.id === 1
                ? 'repair-restoration'
                : s.id === 2
                ? 'tuning-setup'
                : s.id === 3
                ? 'custom-carving'
                : s.id === 5
                ? 'worldwide-shipping'
                : s.id === 6
                ? 'spare-parts'
                : null;
            const linkLabel =
              s.id === 1
                ? 'Explore Repair & Restoration ›'
                : s.id === 2
                ? 'Explore Tuning & Setup ›'
                : s.id === 3
                ? 'Explore Custom Carving ›'
                : s.id === 5
                ? 'Explore Worldwide Shipping ›'
                : s.id === 6
                ? 'Explore Spare Parts & Strings ›'
                : null;

            return (
              <div
                key={s.id}
                className={`service-card${targetPage ? ' service-card--clickable' : ''}`}
                style={{ animationDelay: `${i * 0.1}s` }}
                onClick={targetPage ? () => onNavigate(targetPage) : undefined}
                role={targetPage ? 'button' : undefined}
                tabIndex={targetPage ? 0 : undefined}
                onKeyDown={
                  targetPage
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate(targetPage);
                        }
                      }
                    : undefined
                }
              >
                <div className="service-img-wrap">
                  <img src={s.image} alt={s.title} className="service-img" loading="lazy" />
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.description}</p>
                {linkLabel && <span className="service-more-link">{linkLabel}</span>}
                <div className="service-line" />
              </div>
            );
          })}
        </div>

        {/* Banner */}
        <div className="services-banner">
          <div className="services-banner-text">
            <h3>Free Consultation</h3>
            <p>
              Not sure which Veena is right for you? Talk to our experts — we'll guide you to
              the perfect instrument for your budget, skill level, and musical goals.
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => onNavigate('contact')}
          >
            📞 Speak to an Expert
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
