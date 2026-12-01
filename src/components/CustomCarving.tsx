import React from 'react';
import { PageId } from '../App';
import './RepairRestoration.css';

interface CustomCarvingProps {
  onNavigate: (page: PageId) => void;
}

interface CarvingItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}

const carvingServices: CarvingItem[] = [
  {
    title: 'Yali Head Carving',
    description:
      'Beautifully handcrafted traditional Yali designs that give the Veena its distinctive and elegant appearance.',
    image:
      'https://images.openai.com/static-rsc-4/cYR_rq75Y7S6j9SGchkIThZJgerkVLVvee1Swl2vzdLUZ8bGtQUpDCZXP27sZisFSvv_b_2UeNHrjyvAdcrF9IVCuK08czyDEpJp2kL_cS_qxaEVHAg9wKMFOEDRSafZXAMeuCEb6m1oA7NRdwIZOe84whtidthXXpuC4GB72Xs?purpose=inline',
    fallbackImage: '/images/service-carving.jpg',
  },
  {
    title: 'Deity & Religious Designs',
    description:
      'Custom carvings inspired by Goddess Saraswati and other traditional spiritual motifs.',
    image:
      'https://images.openai.com/static-rsc-4/YqEv1Q0W58oQOl7LT4xa4TZj1gry7h3B5CDSs2WttHwKqfVRwLzKp7CO1xrBUW7fFE1CnA-MSVc304kSp79z8TcmS9XLqpCXx7dvHX8-iAJ0E5aVVrD6F0eSToS0Q86AcSGYduSMkIote9svLRFMyLKcOY1sIN9hqZzexD5dqVU?purpose=inline',
    fallbackImage: '/images/veena-deep-carved.jpg',
  },
  {
    title: 'Floral & Nature Patterns',
    description:
      'Detailed flowers, leaves and traditional nature-inspired patterns carved with artistic precision.',
    image:
      'https://images.openai.com/static-rsc-4/mOn9dc0yOBoP7g3Em9AKd0gnVyQNvE9KuSuRpX5Y73AxXAQ43xq3PpM6H0sfjm-OHc-88LuopTZRCtMcMt_3LFLEgA9xXIeg-AiNuec-PUgsCa6Bx3A2qp9neBZMqEsepGeqv87C-kfJbfuuHJztDPEWiTqB9aCKGNy0nwvkqO9trJSIoEOjqXglM__fA6JB?purpose=inline',
    fallbackImage: '/images/veena-light-carved.jpg',
  },
  {
    title: 'Decorative & Geometric Designs',
    description:
      'Elegant geometric patterns and ornamental details for a distinctive traditional finish.',
    image:
      'https://images.openai.com/static-rsc-4/XakVUeaUylAyYnHQ6Y6LHBFe7xv6RWIR6CDgywHQir6yk960i9ympqQlQqCEimgz2XeGCsT9Q8CDkm8AEmeHNbVsJRJLMpCc7Uv3zp_SOTZRa5of7J2WHDblHKO2mG8RQgiKmTxOlxolldmHAs0V7-AuhqFyiVm6PQYeYBlFsf8?purpose=inline',
    fallbackImage: '/images/why-quality.jpg',
  },
  {
    title: 'Personalized Custom Designs',
    description:
      'Unique carving designs created according to your preferences, ideas and artistic requirements.',
    image:
      'https://images.openai.com/static-rsc-4/xXqzh0_Hdb5qzTR1zdU74I0AUoPtbZ99SPfqBbfYB8cjKM6lk22StwrHGPlFK8UUgm6YGgcQg1oegu8kiYiQtPgkuDvVyv4nEW4uuam6tD3h190reKcrOSYds-2s0JR0gEKipoooS_39aTsAU35IMVb1x0ozxNcl_2o8BMGcvh0?purpose=inline',
    fallbackImage: '/images/veena-madhura.jpg',
  },
];

const whyChooseCarving = [
  'Skilled traditional craftsmanship.',
  'Unique designs made to your preference.',
  'Detailed hand-carved artwork.',
  'Respect for traditional Veena aesthetics.',
  'Personal attention to every design.',
];

const CustomCarving: React.FC<CustomCarvingProps> = ({ onNavigate }) => {
  return (
    <section className="repair-page">
      <div className="repair-container">
        <button
          type="button"
          className="repair-back-btn"
          onClick={() => onNavigate('services')}
        >
          ← Back to Services
        </button>

        <p className="repair-eyebrow">Services · Custom Carving</p>
        <h1 className="section-title">Traditional Handcrafted Veena Carving Services</h1>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="repair-intro">
          We create beautiful, custom-designed carvings that add a unique identity and traditional
          elegance to every Veena. From divine figures to delicate floral patterns, each design is
          carefully handcrafted by our skilled artisans with attention to every detail.
        </p>

        <div className="repair-block">
          <h2 className="repair-subhead">Our Custom Carving Services</h2>
          <div className="repair-grid">
            {carvingServices.map((item) => (
              <article className="repair-card" key={item.title}>
                <div className="repair-img-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="repair-img"
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.src !== window.location.origin + item.fallbackImage) {
                        img.src = item.fallbackImage;
                      }
                    }}
                  />
                </div>
                <h3 className="repair-card-title">{item.title}</h3>
                <p className="repair-card-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="repair-why-box">
          <h2 className="repair-subhead">Why Choose Our Custom Carving?</h2>
          <ul className="repair-why-list">
            {whyChooseCarving.map((point) => (
              <li key={point} className="repair-why-item">
                <span className="repair-check">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div style={{ textAlign: 'center', paddingTop: '12px', borderTop: '1px solid rgba(212,175,55,0.35)' }}>
            <h3 className="repair-card-title" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
              Every Veena Deserves Its Own Artistic Identity!
            </h3>
            <p className="repair-card-desc" style={{ marginBottom: '22px' }}>
              Bring your ideas to life with beautifully handcrafted carvings that make your Veena truly special.
            </p>
            <div className="repair-cta-row">
              <button className="btn-primary" onClick={() => onNavigate('contact')}>
                Enquire About Custom Carving
              </button>
              <a
                href="https://wa.me/917708364112"
                target="_blank"
                rel="noreferrer"
                className="btn-outline repair-wa-btn"
              >
                💬 Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomCarving;
