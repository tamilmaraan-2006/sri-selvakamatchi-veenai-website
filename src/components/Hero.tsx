import React, { useEffect, useRef, useState } from 'react';
import { PageId } from '../App';
import SaraswathiBackground from './SaraswathiBackground';
import './Hero.css';

interface HeroProps {
  onNavigate: (page: PageId) => void;
}

interface SpecialityItem {
  id: string;
  image: string;
  title: string;
  era: string;
  summary: string;
  history: string;
  actionLabel: string;
  actionPage: PageId;
}

const specialityItems: SpecialityItem[] = [
  {
    id: 'traditional',
    image: '/images/veena-plain-ekaandam.jpg',
    title: 'Traditional Saraswati Veena',
    era: '17th-Century Thanjavur Lineage',
    summary:
      'Named after Goddess Saraswati, the Saraswati Veena is the most revered stringed instrument of South Indian Carnatic music.',
    history:
      'Its modern 24-fret form was codified in the 17th century at the Thanjavur royal court under King Raghunatha Nayak and musicologist Govinda Dikshitar, allowing all 72 Melakarta ragas to be played with rich gamakas.',
    actionLabel: 'Explore Veenas',
    actionPage: 'veenai',
  },
  {
    id: 'craftsmanship',
    image: '/images/veena-light-carved.jpg',
    title: 'Quality Craftsmanship',
    era: 'Single-Piece Ekaandam Jackwood',
    summary:
      'Authentic Thanjavur Veenas are carved from aged jackwood (Palaa Maram) seasoned naturally for years for deep acoustic sustain.',
    history:
      'Master luthiers hollow the resonator bowl (Kudam) and neck (Dandi) by hand using traditional chisels, then set 24 brass frets into blackened beeswax and resin (Melam) for accurate pitch and resonance.',
    actionLabel: 'Discover Our Story',
    actionPage: 'about',
  },
  {
    id: 'designs',
    image: '/images/veena-deep-carved.jpg',
    title: 'Elegant Traditional Designs',
    era: 'Yali Scroll & Temple Motifs',
    summary:
      'From smooth Plain Ekaandam finishes to intricate mythological and floral carvings, every instrument is a work of living art.',
    history:
      'The iconic curved Yali (mythical guardian) head, lotus-petal borders, and delicate inlay patterns reflect Thanjavur temple sculpture traditions passed down through generations of artisans.',
    actionLabel: 'View Gallery',
    actionPage: 'gallery',
  },
  {
    id: 'care',
    image: '/images/veena-travel-joint.jpg',
    title: 'Veena Care and Maintenance',
    era: 'Preserving Resonance for Generations',
    summary:
      'With proper fret alignment, bridge care, and climate protection, a handcrafted Veena improves in tone over decades.',
    history:
      'Regular Melam wax inspection, balanced string tension, and safe padded or wooden flight cases keep both concert and travel Veenas in peak performance condition.',
    actionLabel: 'Enquire About Services',
    actionPage: 'services',
  },
];

interface WhyChooseItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  image: string;
  tag: string;
  actionLabel: string;
  actionPage: PageId;
}

const whyChooseItems: WhyChooseItem[] = [
  {
    id: 'beautiful',
    num: '01',
    title: 'Beautiful Traditional Veenas',
    desc: 'Discover the beauty of traditional Saraswati Veenas, made to celebrate the richness of Indian classical music.',
    image: '/images/veena-plain-ekaandam.jpg',
    tag: 'Authentic Thanjavur Heritage',
    actionLabel: 'Explore Our Veenas',
    actionPage: 'veenai',
  },
  {
    id: 'quality',
    num: '02',
    title: 'Quality You Can Appreciate',
    desc: 'We focus on good design, neat finishing and attention to every detail of our Veenas.',
    image: '/images/why-quality.jpg',
    tag: 'Fine Design & Neat Finishing',
    actionLabel: 'View Craftsmanship Gallery',
    actionPage: 'gallery',
  },
  {
    id: 'right-veena',
    num: '03',
    title: 'The Right Veena for You',
    desc: 'Whether you are a beginner or an experienced musician, we are happy to help you find a Veena that suits your needs.',
    image: '/images/why-right-veena.jpg',
    tag: 'Beginner to Concert Grade',
    actionLabel: 'Browse Collection',
    actionPage: 'veenai',
  },
  {
    id: 'here-to-help',
    num: '04',
    title: 'Here to Help You',
    desc: 'Your satisfaction matters to us. We are always happy to answer your questions and guide you with your purchase.',
    image: '/images/why-help.jpg',
    tag: 'Dedicated Guidance & Support',
    actionLabel: 'Contact Us',
    actionPage: 'contact',
  },
];

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [activeSpeciality, setActiveSpeciality] = useState<string>('traditional');
  const homeRef = useRef<HTMLDivElement>(null);
  const currentSpec =
    specialityItems.find((item) => item.id === activeSpeciality) || specialityItems[0];

  useEffect(() => {
    const root = homeRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll('.home-section'));
    if (!('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const marqueeItems: { label: string; page: PageId }[] = [
    { label: 'Traditional Saraswati Veena', page: 'veenai' },
    { label: 'Three Generations of Craftsmanship', page: 'about' },
    { label: 'Seasoned Thanjavur Jackwood', page: 'gallery' },
    { label: 'Custom Traditional Carvings', page: 'custom-carving' },
    { label: 'Veena Repair & Tuning', page: 'repair-restoration' },
    { label: 'Worldwide Delivery', page: 'worldwide-shipping' },
  ];

  return (
    <div id="home" className="home-page" ref={homeRef}>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-bg-image" />
        <div className="hero-overlay" />
        <SaraswathiBackground />

        <div className="hero-content">
          <div className="hero-badge animate-fadeInUp">
            <span className="badge-line" />
            <span>Thanjavur Heritage · Indian Classical Music</span>
            <span className="badge-line" />
          </div>

          <h1 className="hero-title animate-fadeInUp animate-delay-1">
            <span className="hero-title-line2">Sri Selvakamatchi Veenai</span>
            <span className="hero-title-line3">The Tradition of Music, Crafted in Every String</span>
          </h1>

          <div className="hero-tamil animate-fadeInUp animate-delay-2">
            ஸ்ரீ செல்வகாமாட்சி வீணை
          </div>

          <p className="hero-subtitle animate-fadeInUp animate-delay-2">
            Discover the timeless beauty of the Saraswati Veena at <strong>Sri Selvakamatchi Veenai</strong>.
            Explore traditional craftsmanship, elegant designs, and quality Veenas created for musicians
            who value the richness of Indian classical music.
          </p>

          <div className="hero-buttons animate-fadeInUp animate-delay-4">
            <button className="btn-primary" onClick={() => onNavigate('veenai')}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="7" cy="17" r="4.5" />
                <path d="M10.2 13.8L19.5 4.5" />
                <path d="M17.5 3.5c1.5-.5 3 .5 3 2s-1.5 2-2.5 1.5" />
                <circle cx="16.5" cy="9.5" r="1.5" />
              </svg>
              Explore Our Veenas
            </button>
            <button className="btn-outline" onClick={() => onNavigate('contact')}>
              📞 Enquire Now
            </button>
          </div>
        </div>

        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="rgba(253, 248, 238, 0.72)"
            />
          </svg>
        </div>
      </section>

      {/* Continuous Sliding Heritage Strip */}
      <div className="heritage-marquee">
        <div className="heritage-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <button
              type="button"
              className="heritage-marquee-item"
              key={`${item.label}-${idx}`}
              onClick={() => onNavigate(item.page)}
            >
              <span className="marquee-diamond" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* About Us Section */}
      <section className="home-section home-section--light">
        <div className="home-container home-narrow">
          <p className="home-eyebrow">About Us</p>
          <h2 className="section-title">Preserving the Tradition of the Saraswati Veena</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="home-lead">
            At <strong>Sri Selvakamatchi Veenai</strong>, we believe that a Veena is more than a musical
            instrument – it is a symbol of India's rich musical heritage.
          </p>
          <p className="home-body">
            Our passion lies in bringing the beauty of the traditional Saraswati Veena to musicians,
            learners, and music enthusiasts. With attention to craftsmanship and respect for tradition,
            we aim to help every customer find a Veena that connects them with the timeless world of
            Indian classical music.
          </p>
          <div className="home-actions">
            <button className="btn-primary" onClick={() => onNavigate('about')}>
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Our Speciality */}
      <section className="home-section home-section--beige">
        <div className="home-container">
          <p className="home-eyebrow">Our Speciality</p>
          <h2 className="section-title">Everything About the Veena, All in One Place</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="section-subtitle">
            Select any pillar below to explore the history, woodcraft, and care behind the Saraswati Veena.
          </p>

          <div className="home-grid-4">
            {specialityItems.map((item) => (
              <button
                type="button"
                className={`home-card home-card--center home-card--interactive${
                  activeSpeciality === item.id ? ' active' : ''
                }`}
                key={item.id}
                onClick={() => setActiveSpeciality(item.id)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="home-card-logo-img"
                />
                <h3 className="home-card-title">{item.title}</h3>
                <span className="home-card-hint">
                  {activeSpeciality === item.id ? 'Viewing Details' : 'Click to Explore'}
                </span>
              </button>
            ))}
          </div>

          {/* Interactive History & Detail Panel */}
          <div className="spec-detail-panel" key={currentSpec.id}>
            <div className="spec-detail-img-wrap">
              <img
                src={currentSpec.image}
                alt={currentSpec.title}
                className="spec-detail-img"
              />
            </div>
            <div className="spec-detail-content">
              <span className="spec-detail-era">{currentSpec.era}</span>
              <h3 className="spec-detail-title">{currentSpec.title}</h3>
              <p className="spec-detail-summary">{currentSpec.summary}</p>
              <div className="spec-history-box">
                <span className="spec-history-label">Veena History &amp; Heritage</span>
                <p className="spec-history-text">{currentSpec.history}</p>
              </div>
              <button
                className="btn-primary"
                onClick={() => onNavigate(currentSpec.actionPage)}
              >
                {currentSpec.actionLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Collection */}
      <section className="home-section home-section--light">
        <div className="home-container">
          <p className="home-eyebrow">Our Collection</p>
          <h2 className="section-title">Discover the Beauty of the Saraswati Veena</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="section-subtitle">
            Explore our collection of traditional Veenas, crafted with attention to detail and inspired
            by the rich heritage of Indian classical music.
          </p>

          <div className="collection-minimal-grid">
            {[
              {
                num: '01',
                title: 'Traditional Saraswati Veena',
                desc: 'A timeless classical instrument known for its graceful design and beautiful musical expression.',
                image: '/images/veena-plain-ekaandam.jpg',
                cta: 'Explore Veenas',
                page: 'veenai' as PageId,
              },
              {
                num: '02',
                title: 'Veena – Custom Orders',
                desc: 'Enquire about Veenas based on your preferred design and requirements.',
                image: '/images/veena-deep-carved.jpg',
                cta: 'Request Custom Order',
                page: 'contact' as PageId,
              },
              {
                num: '03',
                title: 'Veena Accessories & Spares',
                desc: 'Explore available accessories and essential components for your Veena.',
                image: '/images/service-tuning.jpg',
                cta: 'View Spares & Parts',
                page: 'spare-parts' as PageId,
              },
            ].map((col) => (
              <article
                className="collection-minimal-item"
                key={col.num}
                onClick={() => onNavigate(col.page)}
              >
                <div className="collection-minimal-img-wrap">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="collection-minimal-img"
                    loading="lazy"
                  />
                </div>
                <div className="collection-minimal-meta">
                  <span className="collection-minimal-num">{col.num}</span>
                  <span className="collection-minimal-rule" />
                </div>
                <h3 className="collection-minimal-title">{col.title}</h3>
                <p className="collection-minimal-desc">{col.desc}</p>
                <span className="collection-minimal-link">{col.cta} ›</span>
              </article>
            ))}
          </div>

          <div className="home-actions">
            <button className="btn-primary" onClick={() => onNavigate('veenai')}>
              View Our Collection
            </button>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="home-section home-section--teal">
        <div className="home-container home-narrow">
          <p className="home-eyebrow home-eyebrow--gold">Craftsmanship</p>
          <h2 className="section-title home-title--gold">Where Tradition Meets Fine Craftsmanship</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="home-lead home-text--light">
            Every Veena represents a beautiful combination of artistic design, traditional knowledge,
            and careful workmanship.
          </p>
          <p className="home-body home-text--light">
            From its graceful shape to its intricate detailing, the Saraswati Veena reflects generations
            of Indian musical heritage. We value the craftsmanship that makes every instrument special.
          </p>
          <div className="home-actions">
            <button className="btn-primary" onClick={() => onNavigate('gallery')}>
              Explore Our Craftsmanship
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section home-section--beige">
        <div className="home-container">
          <p className="home-eyebrow">Why Choose Us?</p>
          <h2 className="section-title">Bringing Tradition and Quality Together</h2>
          <div className="gold-divider"><div className="diamond" /></div>

          <div className="why-minimal-grid">
            {whyChooseItems.map((item) => (
              <article key={item.id} className="why-minimal-item">
                <div className="why-minimal-img-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="why-minimal-img"
                    loading="lazy"
                  />
                </div>
                <div className="why-minimal-meta">
                  <span className="why-minimal-line why-minimal-line--left" />
                  <span className="why-minimal-num">{item.num}</span>
                  <span className="why-minimal-line" />
                </div>
                <h3 className="why-minimal-title">{item.title}</h3>
                <p className="why-minimal-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Veena Care & Services */}
      <section className="home-section home-section--light">
        <div className="home-container home-narrow">
          <p className="home-eyebrow">Veena Care &amp; Services</p>
          <h2 className="section-title">Keep Your Veena Beautiful and Well Maintained</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="home-lead">
            Proper care helps preserve the appearance, condition, and musical performance of your Veena.
          </p>
          <p className="home-body">
            Explore assistance for available Veena maintenance, repairs, and spare parts.
          </p>
          <div className="home-actions">
            <button className="btn-primary" onClick={() => onNavigate('services')}>
              Enquire About Services
            </button>
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section className="home-section home-section--beige">
        <div className="home-container home-narrow">
          <p className="home-eyebrow">Contact Us</p>
          <h2 className="section-title">Let Us Help You Find Your Veena</h2>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="home-lead">
            Looking for a traditional Saraswati Veena? Have questions about our collection, pricing,
            or custom requirements?
          </p>
          <p className="home-body">
            Get in touch with us. We would be happy to assist you.
          </p>
          <div className="home-actions home-actions--row">
            <button className="btn-primary" onClick={() => onNavigate('contact')}>
              Contact Us
            </button>
            <a
              href="https://wa.me/917708364112"
              target="_blank"
              rel="noreferrer"
              className="btn-outline home-btn-dark"
            >
              💬 Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
