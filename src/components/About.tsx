import React from 'react';
import { PageId } from '../App';
import './About.css';

interface AboutProps {
  onNavigate: (page: PageId) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <p className="about-eyebrow">OUR STORY</p>
        <h2 className="section-title about-main-title">
          A Legacy of Three Generations. A Passion That Lives Through Every Veena.
        </h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>

        {/* Centered Veena Image */}
        <div className="about-images">
          <div className="about-img-main">
            <img
              src="/images/veena-deep-carved.jpg"
              alt="Thanjavur Saraswati Veena"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-text">
          <div className="about-story-card">
            <p className="about-lead">
              For over three generations, our family has dedicated its knowledge, skill and love
              to crafting the traditional Saraswati Veena.
            </p>

            <div className="about-section-block">
              <h3 className="about-subhead">Crafted with Tradition. Perfected with Passion.</h3>
              <p className="about-para">
                From selecting quality seasoned wood to shaping the instrument, creating intricate
                traditional carvings, assembling its components and carefully tuning its strings,
                every stage receives personal attention. Our craftsmen bring together time-honoured
                techniques and careful workmanship to create instruments that reflect the beauty,
                elegance and character of the Thanjavur Saraswati Veena.
              </p>
            </div>

            <div className="about-section-block">
              <h3 className="about-subhead">Preserving Tradition for the Next Generation</h3>
              <p className="about-para">
                We believe the beauty of the Veena should never be lost with time. That is why we
                continue to honour traditional methods while serving the needs of today's musicians,
                music students, performers and passionate collectors.
              </p>
            </div>

            <div className="about-section-block">
              <h3 className="about-subhead">Our Promise</h3>
              <p className="about-para">
                At Sri Selvakamatchi Veenai, every instrument represents our family's dedication,
                our respect for tradition and our love for music.
              </p>
            </div>

            <p className="about-closing-line">
              Three Generations of Trust. A Lifetime of Music. A Tradition That Lives Forever.
            </p>
          </div>

          <div className="about-pillars">
            {[
              { image: '/images/veena-plain-ekaandam.jpg', title: 'Seasoned Jackwood', desc: 'Only the finest, aged teak and jackwood — naturally dried for 3+ years.' },
              { image: '/images/why-quality.jpg', title: 'Hand-Crafted', desc: 'Every fret, bridge, and carving shaped by skilled artisan hands.' },
              { image: '/images/why-right-veena.jpg', title: 'Concert Quality', desc: 'Instruments favoured by professional sabha performers.' },
              { image: '/images/service-shipping.jpg', title: 'Ships Worldwide', desc: 'Safely delivered to musicians in 25+ countries.' },
            ].map((p) => (
              <div className="about-pillar" key={p.title}>
                <img src={p.image} alt={p.title} className="pillar-img" loading="lazy" />
                <div>
                  <h4 className="pillar-title">{p.title}</h4>
                  <p className="pillar-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-cta-wrap">
            <button
              className="btn-primary"
              onClick={() => onNavigate('veenai')}
            >
              View Our Veenas
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
