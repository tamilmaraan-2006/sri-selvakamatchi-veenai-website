import React from 'react';
import { PageId } from '../App';
import './RepairRestoration.css';

interface WorldwideShippingProps {
  onNavigate: (page: PageId) => void;
}

interface ShippingItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}

const shippingServices: ShippingItem[] = [
  {
    title: 'Safe & Secure Packaging',
    description:
      'Carefully packing every Veena with protective materials to reduce the risk of damage during transit.',
    image:
      'https://images.openai.com/static-rsc-4/_k19b6GSpaWggOccGns7jwobUS2MDsYjW5ETTqnMFFWA3mS3TEMPPkcqBCgFjbju-0NBbx1l17YNZmlWUpWaxcu3dObUSXQtMMsbpiHcq-f6ePhJOEtAeOmOxL0t7C2_-ZE7D-MN36oy_53_arlrBAfrF8VFjofgTN5texqynLU?purpose=inline',
    fallbackImage: '/images/service-shipping.jpg',
  },
  {
    title: 'Custom Wooden Flight Cases',
    description:
      'Strong, specially designed wooden cases available for additional protection during long-distance shipping.',
    image:
      'https://images.openai.com/static-rsc-4/WfYSsLAqplUp5lc-spcnmPD3R0qWzH_5QuP_l9Ge9KIPA6k70Dw4EicZnijuWn03QYFGQ2NNTZ1APE2pI0TnjZCyI_UIR6qKm4dNARNolD8akAqp_V6kxrO9uyGdd_5yXs9wTF2QnFUW__WcrdLa7ER8vQ08mHZF1u3gmAuBeuo?purpose=inline',
    fallbackImage: '/images/veena-travel-joint.jpg',
  },
  {
    title: 'Domestic & International Delivery',
    description:
      'Shipping arrangements for customers across India and selected international destinations.',
    image:
      'https://images.openai.com/static-rsc-4/lGb0TLngbX2r1S3wa-O25lWbaz-w1HEfaHZ_ARqknGXgsEdHtYZ76os-AU5K9_6FnHHx7IzWBRUEEdbZEIlECXB6lqw3uyOl-uq-b9vloVFp6020qriXSdYyrL28AUZsX61AQUjwsGd_tROAqTDimJqtMf_mwPX3ALIzn3qF2fw?purpose=inline',
    fallbackImage: '/images/service-shipping.jpg',
  },
  {
    title: 'Shipment Tracking',
    description:
      "Tracking details provided so you can follow your Veena's delivery journey.",
    image:
      'https://images.openai.com/static-rsc-4/rTXiePUKW-dqJHft2HwBUqizs7ahyb7-nYjlumGazoRjoA3na6CpFTJR4DS793YAUN9opk0GPuu8KvmLtEju2Zyq7Ue7FYkAvLbkACy481DdMP_Cvi__QtQ-iWyZPLGjS5s3sRx418tC5EDG9OJ9RNNhQUzACfl71RZAq8oqdCU?purpose=inline',
    fallbackImage: '/images/veena-plain-ekaandam.jpg',
  },
  {
    title: 'Careful Handling',
    description:
      'Special attention to the delicate structure and traditional craftsmanship of every instrument.',
    image:
      'https://images.openai.com/static-rsc-4/7sjd7GBEzX-3hCCXrOgWBssSrgUfDdWpZpxVBwDf4Caz0nja-Fvh_cdSJ-KzorddkMJNuX8s6zgfv-32FFeeJbeN3w8XnxiXgaWKFGxyMQRcfa3WrBGeWtPPFpHZ6-9bu5lYvEtNQ34IVFNtsrd2sOfjlTZbwfsdwedkLW5Vh3E?purpose=inline',
    fallbackImage: '/images/why-right-veena.jpg',
  },
];

const whyChooseShipping = [
  'Protective packaging for delicate instruments.',
  'Custom wooden cases available.',
  'Delivery options across India and worldwide.',
  'Shipment tracking for every order.',
  'Careful handling from dispatch to delivery.',
];

const WorldwideShipping: React.FC<WorldwideShippingProps> = ({ onNavigate }) => {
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

        <p className="repair-eyebrow">Services · Worldwide Shipping</p>
        <h1 className="section-title">Safe &amp; Reliable Veena Delivery Across the World</h1>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="repair-intro">
          We deliver our handcrafted Veenas to customers across India and around the world. Every
          instrument is carefully packed to protect its beauty and quality during transportation.
          From secure packaging to shipment tracking, we take special care to make sure your Veena
          reaches you safely.
        </p>

        <div className="repair-block">
          <h2 className="repair-subhead">Our Shipping Services</h2>
          <div className="repair-grid">
            {shippingServices.map((item) => (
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
          <h2 className="repair-subhead">Why Choose Our Shipping Service?</h2>
          <ul className="repair-why-list">
            {whyChooseShipping.map((point) => (
              <li key={point} className="repair-why-item">
                <span className="repair-check">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div style={{ textAlign: 'center', paddingTop: '12px', borderTop: '1px solid rgba(212,175,55,0.35)' }}>
            <h3 className="repair-card-title" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
              From Our Workshop to Your Doorstep, Wherever You Are!
            </h3>
            <p className="repair-card-desc" style={{ marginBottom: '22px' }}>
              Enjoy the beauty of traditional Veena craftsmanship, delivered with care to your home.
            </p>
            <div className="repair-cta-row">
              <button className="btn-primary" onClick={() => onNavigate('contact')}>
                Enquire About Shipping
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

export default WorldwideShipping;
