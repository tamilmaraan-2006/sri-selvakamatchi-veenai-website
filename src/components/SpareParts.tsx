import React from 'react';
import { PageId } from '../App';
import './RepairRestoration.css';

interface SparePartsProps {
  onNavigate: (page: PageId) => void;
}

interface SparePartItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}

const sparePartItems: SparePartItem[] = [
  {
    title: 'Veena Strings',
    description:
      'Quality replacement strings designed to deliver clear tones, smooth playing and consistent musical sound.',
    image:
      'https://images.openai.com/static-rsc-4/4gsX_DPMPLaPKiMZrlmqIesMK2LHrNPLNloQEit6B0N8AFvkIYOUI1E2_QEOiIMsDsZb-atgwbBF6cKBPip8kPqXSZywophYOvONluRLHPLWCAvjyXcLALvhrtKMvCs3zB1H5Vbdb288EkbaavcC62uvrGpPz2UR_7AU-MXHqEw?purpose=inline',
    fallbackImage: '/images/veena-plain-ekaandam.jpg',
  },
  {
    title: 'Veena Frets',
    description:
      'Carefully selected frets to support accurate notes and comfortable playing.',
    image:
      'https://images.openai.com/static-rsc-4/oimlHikBjEhL-SiY7ElpKoAEl2o8H-fLPV1xdnEc5ZiPe2lr5PWkwVgbl9f7PabRCSh1aRMoX5qk_NJDfCpT6vk5e9O_cS1tpUPW8TTdCTGGnHYCmItTGmSOa3MnetPCN4QOAsLok_zpo73D7sITx63Y1w6E9kL4vvZSkN5vR0w?purpose=inline',
    fallbackImage: '/images/service-tuning.jpg',
  },
  {
    title: 'Veena Bridges',
    description:
      'Quality bridges designed to support proper string contact, vibration and sound resonance.',
    image:
      'https://images.openai.com/static-rsc-4/Mf_NqJT162WbwJw8ovPFYwCy2_FltgweDbhVwYtP5aVeh6ZZEomgLD9bn4OxYMreO1fhXpkbYRombBht1ncbCzyhjpKvUBP4aeT_9OLSfNTkv5jzfX3ixCF3H2bue40-CF-bTboPi8M-6N67BDc10I0St5CeZJue30XDfoSj1nw?purpose=inline',
    fallbackImage: '/images/veena-light-carved.jpg',
  },
  {
    title: 'Wooden Components',
    description:
      'Selected wooden parts and essential components for Veena maintenance and replacement.',
    image:
      'https://images.openai.com/static-rsc-4/jacvjy7mrYnwo2YiaFkdF35wdtMNLG3VObX90RcMDnBSRyrMtSgRD-UkxXajVT-qo8niktxenRZvJwGFpQQnb1VKPyCGW5hqL1ZfdEU30yCeEEHfhwan2wrrY5w-R-yQQu1JrH5QB_0CsufR40bGd-qDTbdwjEZ4XuBFcvlCuhc?purpose=inline',
    fallbackImage: '/images/service-carving.jpg',
  },
  {
    title: 'Wooden Cases',
    description:
      'Protective wooden cases to store and transport your Veena safely.',
    image:
      'https://images.openai.com/static-rsc-4/_k19b6GSpaWggOccGns7jwobUS2MDsYjW5ETTqnMFFWA3mS3TEMPPkcqBCgFjbju-0NBbx1l17YNZmlWUpWaxcu3dObUSXQtMMsbpiHcq-f6ePhJOEtAeOmOxL0t7C2_-ZE7D-MN36oy_53_arlrBAfrF8VFjofgTN5texqynLU?purpose=inline',
    fallbackImage: '/images/service-shipping.jpg',
  },
  {
    title: 'Veena Accessories',
    description:
      'Useful accessories and replacement essentials for maintaining your instrument.',
    image:
      'https://images.openai.com/static-rsc-4/jpT_HH1-ThTvwh2i0qgyHRIqzfVxx_4EjYIhuy4gwUyUL6418e7xqn2RYYFyYx5O7IgN3_ElBmIOwK9BHUikxTW83D35iIc1Ri_xGLQEpR4i_yt1ycYJ_9UsCmRN-UH_HUaPE_yqZQVoKArKCXwWF4FSKRJW-GQf40h8-Kq_y3A?purpose=inline',
    fallbackImage: '/images/veena-travel-joint.jpg',
  },
];

const whyChooseParts = [
  'Quality components for traditional Veenas.',
  'Essential parts for maintenance and replacement.',
  'Carefully selected materials.',
  'Suitable options for different Veena models.',
  'Accessories to support long-lasting performance.',
];

const SpareParts: React.FC<SparePartsProps> = ({ onNavigate }) => {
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

        <p className="repair-eyebrow">Services · Spare Parts &amp; Strings</p>
        <h1 className="section-title">Quality Veena Spare Parts &amp; Accessories</h1>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="repair-intro">
          We offer essential Veena spare parts and accessories to help maintain the instrument's
          traditional sound, quality and performance. From quality strings to carefully crafted
          wooden components, find the right accessories for your musical needs.
        </p>

        <div className="repair-block">
          <h2 className="repair-subhead">Our Spare Parts &amp; Accessories</h2>
          <div className="repair-grid">
            {sparePartItems.map((item) => (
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
          <h2 className="repair-subhead">Why Choose Our Spare Parts?</h2>
          <ul className="repair-why-list">
            {whyChooseParts.map((point) => (
              <li key={point} className="repair-why-item">
                <span className="repair-check">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div style={{ textAlign: 'center', paddingTop: '12px', borderTop: '1px solid rgba(212,175,55,0.35)' }}>
            <h3 className="repair-card-title" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
              Every Detail Matters in Beautiful Music!
            </h3>
            <p className="repair-card-desc" style={{ marginBottom: '22px' }}>
              Find the right strings, components and accessories to keep your Veena sounding beautiful and ready to play.
            </p>
            <div className="repair-cta-row">
              <button className="btn-primary" onClick={() => onNavigate('contact')}>
                Enquire About Spare Parts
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

export default SpareParts;
