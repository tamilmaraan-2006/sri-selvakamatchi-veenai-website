import React from 'react';
import { PageId } from '../App';
import './RepairRestoration.css';

interface TuningSetupProps {
  onNavigate: (page: PageId) => void;
}

interface TuningItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}

const tuningServices: TuningItem[] = [
  {
    title: 'Pitch Adjustment',
    description:
      'Setting the correct musical pitch to produce accurate notes and maintain proper Shruti.',
    image:
      'https://images.openai.com/static-rsc-4/Oslt3PwAClsQyvpXrkQXKGPfMxbEqOavYfxr7M7iTIMmT8AR7qVYIMAhZnwf8wqQA4mcxbhqD_o1lB9MG0VlCbFtYoBHRwKNupzLrYExiQq-2zCmY6MHOk96UD__8RTbZK6G0DjAn88sl_9PhzU3Z-4e9LYBeA0MPxbssIhD0ak?purpose=inline',
    fallbackImage: '/images/service-tuning.jpg',
  },
  {
    title: 'String Tension Balancing',
    description:
      'Adjusting string tension for smooth playing, consistent pitch and better musical response.',
    image:
      'https://images.openai.com/static-rsc-4/jgaKPZdupetM10tWmiVUU2laqrXwnFQrh9xh4w01233dA-fNYyuK0sMqPCcdNFtWRrOyiSAbTFlQD_-QDRpakwuKM4rh7AEvrjT98wn1-crMqMiFSVKDcPq7xRh1OhQAmylPb6Cbho_nsEGS9kkZKGi1jd67IqMzl12bgJMk_K4?purpose=inline',
    fallbackImage: '/images/veena-plain-ekaandam.jpg',
  },
  {
    title: 'Bridge Fine-Tuning',
    description:
      'Fine-adjusting bridge positioning to achieve balanced tones and improved sound resonance.',
    image:
      'https://images.openai.com/static-rsc-4/Mf_NqJT162WbwJw8ovPFYwCy2_FltgweDbhVwYtP5aVeh6ZZEomgLD9bn4OxYMreO1fhXpkbYRombBht1ncbCzyhjpKvUBP4aeT_9OLSfNTkv5jzfX3ixCF3H2bue40-CF-bTboPi8M-6N67BDc10I0St5CeZJue30XDfoSj1nw?purpose=inline',
    fallbackImage: '/images/veena-light-carved.jpg',
  },
  {
    title: 'Fret Position Calibration',
    description:
      'Checking fret positions to support accurate notes and smooth transitions between swaras.',
    image:
      'https://images.openai.com/static-rsc-4/rnEdb-9fT0RWghzaMwCl9-pDRXCkvIUK-VmP48leek9bWD9m-68y0hCEpzrKgheLuZQflgZ1x2HOuyOqZHX8zNDStACwTqLLW_fWPhKyLtsYMgR04kdgXe8jLGuww2ahM4QYcJ52v-lLC3osbytWMs-_MpKBlCIP2UJ5dj_XsoI?purpose=inline',
    fallbackImage: '/images/veena-deep-carved.jpg',
  },
  {
    title: 'Intonation Checking',
    description:
      'Checking note accuracy across different playing positions for consistent musical output.',
    image:
      'https://images.openai.com/static-rsc-4/Jo1N7cB3UWQ2r-vSsSrNCWNSklHB5lQyAD1seMfOnzyyMcyA5rW3kAPGnvqL1hX_2DJYNdfNbP1_rzlr6GHjxesdqFiUvvyx3IYBYJ2BHGB3rJF6j4PcFuUIzR8gxcYNNF_Xu_rP36cq8e4vAFPgWJ-PzR2B9PUuZkugdgFZLog?purpose=inline',
    fallbackImage: '/images/why-help.jpg',
  },
  {
    title: 'Playing Comfort Setup',
    description:
      'Fine-tuning the overall playing setup for a comfortable and enjoyable musical experience.',
    image:
      'https://images.openai.com/static-rsc-4/j8V0C8KDe-xhT_Ym7pjSlsC4pqymZKik3U28CQQoWbSh0g9NFKyxU7YWM4W3rXK9UbvbBbYXekYJVZMoO9-1wFGoN8eXBKcR9Fp9FlkhogmgyqwYYm8MPC7fezfQ9hQFzDia_6NFMc0r5kl70VwIX-m8SqPUriV0zC_pjqfBW3Q?purpose=inline',
    fallbackImage: '/images/veena-madhura.jpg',
  },
];

const TuningSetup: React.FC<TuningSetupProps> = ({ onNavigate }) => {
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

        <p className="repair-eyebrow">Services · Tuning &amp; Setup</p>
        <h1 className="section-title">Professional Veena Tuning &amp; Setup Services</h1>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="repair-intro">
          We provide precise tuning and setup services to help your Veena produce clear, balanced
          and harmonious sounds. Every adjustment is carefully made to ensure accurate notes and a
          comfortable playing experience.
        </p>

        <div className="repair-block">
          <h2 className="repair-subhead">Our Tuning &amp; Setup Services</h2>
          <div className="repair-grid">
            {tuningServices.map((item) => (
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

        <div className="repair-why-box" style={{ textAlign: 'center' }}>
          <h2 className="repair-subhead" style={{ marginBottom: '12px' }}>
            Experience the Perfect Harmony of Every Note!
          </h2>
          <p className="repair-intro" style={{ marginBottom: '28px' }}>
            Give your Veena the right tuning and setup for beautiful sound, accurate notes and a
            smooth playing experience.
          </p>
          <div className="repair-cta-row">
            <button className="btn-primary" onClick={() => onNavigate('contact')}>
              Enquire About Tuning &amp; Setup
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
    </section>
  );
};

export default TuningSetup;
