import React from 'react';
import { PageId } from '../App';
import './RepairRestoration.css';

interface RepairRestorationProps {
  onNavigate: (page: PageId) => void;
}

interface RepairItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}

const repairServices: RepairItem[] = [
  {
    title: 'String & Tuning Repair',
    description:
      'Replacement of damaged strings, tuning peg adjustments and fixing tuning-related problems for better sound.',
    image:
      'https://images.openai.com/static-rsc-4/4nHHYAOvhh8q-Qd77gFodnZ44ZS7YxfgsShGG3fSPEqzYL8dVclrpz0BrbORpEhseE8wOnAZNlr80eyRQomqIYqtIiwN-oaIzxwMXSo4Cle5hZkqpA6sl7V48SCm159PqBUWGbK_MeFo3Df3nOKMEf8cF6huY-WxZXKelENUa7I?purpose=inline',
    fallbackImage: '/images/service-tuning.jpg',
  },
  {
    title: 'Bridge & Fret Repair',
    description:
      'Repairing or replacing damaged bridges and correcting loose, bent or damaged frets.',
    image:
      'https://images.openai.com/static-rsc-4/Oslt3PwAClsQyvpXrkQXKGPfMxbEqOavYfxr7M7iTIMmT8AR7qVYIMAhZnwf8wqQA4mcxbhqD_o1lB9MG0VlCbFtYoBHRwKNupzLrYExiQq-2zCmY6MHOk96UD__8RTbZK6G0DjAn88sl_9PhzU3Z-4e9LYBeA0MPxbssIhD0ak?purpose=inline',
    fallbackImage: '/images/service-repair.jpg',
  },
  {
    title: 'Woodwork & Crack Repair',
    description:
      'Repairing minor cracks, loose wooden joints and damaged wooden parts to improve strength and stability.',
    image:
      'https://images.openai.com/static-rsc-4/Biw5h5RlOUeuoJb8u_21QFJlMbAeP82zIefXZ3whbRkYyjn2lRgM5SK8bp-K90DXO7bbr2bSHmYiXnCievR-Wq-96GNqFf4qoaGC9tQyWDmWEvDiWsBkHR-aO1rW5axkUmyu2Ve1uCitWxHzFrlHQzTw0qMgoe8V-_EOiTGtRYtc9VVG6lZAi6q5ocJdzDn8?purpose=inline',
    fallbackImage: '/images/why-quality.jpg',
  },
  {
    title: 'Polishing & Finishing',
    description:
      'Cleaning, polishing and improving the appearance of the Veena while maintaining its traditional beauty.',
    image:
      'https://images.openai.com/static-rsc-4/WO5-ZZMY5O8WKvsF7ws-fgEwEiKb7rLqcAtQPeLmsdnExa3ibWVfslcN1z4lTLI_-vqa6pyjzHuk2KzZ_wZS2fWKByTEFZZ1QuuRPlPMPytPeMmGl_7oGo5Lm9mQhbyMICFbUXe5AvACYXkWm-vALy_JaRJjFc9ju2j_qxPNNYU?purpose=inline',
    fallbackImage: '/images/veena-plain-ekaandam.jpg',
  },
];

const restorationServices: RepairItem[] = [
  {
    title: 'Antique Veena Restoration',
    description:
      'Bringing old and antique Veenas back to life through careful restoration of their wooden structure and traditional appearance.',
    image:
      'https://images.openai.com/static-rsc-4/5OeMwLk-6WvtBHHV3HwLA9MCtPXzKPj_w4w0KcMYzPBJ4YLFkykqGFTwEhoN6bxdmQeMVTI14ivGMRasfuBoe4sNomJEpUexBjgDMFtKCp4VZ-HB0hig-zaCNDDlAxWVkNtPqZSNN0f36XqTjif1MCPJLxpdBHBPWRlGmoOPZt8?purpose=inline',
    fallbackImage: '/images/veena-deep-carved.jpg',
  },
  {
    title: 'Complete Veena Restoration',
    description:
      'Restoring worn-out instruments by repairing damaged components, improving their finish and attending to structural issues.',
    image:
      'https://images.openai.com/static-rsc-4/NC6O4QCEm3oUbWxhY63BBZ-Yh7R2iNhbqka9z90qo6Lhyah37xgePPpfRh3hXOhqwoPLwwnWrRPAS-UYU5Lds4BuMHbhyRy4opSNkXUoQA1d0VsRetIc5D3JFL-gaIltBFJKCcQzlQtgk95tRvuMcWfJ-OlUIgiK0L58yGGBu84?purpose=inline',
    fallbackImage: '/images/veena-light-carved.jpg',
  },
  {
    title: 'Traditional Design Restoration',
    description:
      'Carefully restoring traditional carvings, decorative details and wooden designs wherever possible.',
    image:
      'https://images.openai.com/static-rsc-4/4DX_YY5z2X0u2g2RdisyQCAXc29r2n7YAMpXFshr-If3QZMutci_4w7jJTQKtU6TcLvGptEsGZifdPp_1vjPPVRaDq6tJu3G6WUvpNdu8hQzwclJEGSfmC-7nk1DmXnetTfNMe2huUnM3QrbgUthlfqLfydPZC0idabfS7AfkCk?purpose=inline',
    fallbackImage: '/images/service-carving.jpg',
  },
];

const whyChooseList = [
  'Experienced traditional craftsmanship.',
  'Careful handling of old and valuable Veenas.',
  'Quality materials and attention to detail.',
  "Repair solutions based on the instrument's condition.",
  "Respect for the Veena's traditional design and sound.",
];

const RepairRestoration: React.FC<RepairRestorationProps> = ({ onNavigate }) => {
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

        <p className="repair-eyebrow">Veena Care &amp; Restoration</p>
        <h1 className="section-title">Professional Veena Repair &amp; Restoration Services</h1>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="repair-intro">
          We provide careful repair and restoration services to keep your Veena beautiful, functional
          and ready to create beautiful music. From minor repairs to restoring old and antique
          Veenas, every instrument receives personal attention and expert care.
        </p>

        {/* Our Repair Services */}
        <div className="repair-block">
          <h2 className="repair-subhead">Our Repair Services</h2>
          <div className="repair-grid">
            {repairServices.map((item) => (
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

        {/* Our Restoration Services */}
        <div className="repair-block">
          <h2 className="repair-subhead">Our Restoration Services</h2>
          <div className="repair-grid">
            {restorationServices.map((item) => (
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

        {/* Why Choose Our Service? */}
        <div className="repair-why-box">
          <h2 className="repair-subhead">Why Choose Our Service?</h2>
          <ul className="repair-why-list">
            {whyChooseList.map((point) => (
              <li key={point} className="repair-why-item">
                <span className="repair-check">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="repair-cta-row">
            <button className="btn-primary" onClick={() => onNavigate('contact')}>
              Enquire About Repair &amp; Restoration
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

export default RepairRestoration;
