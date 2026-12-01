import React, { useState } from 'react';
import './Gallery.css';

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

const galleryCategories = [
  'All',
  'Classical Veenas',
  'Carved Editions',
  'Travel & Concert',
];

const galleryImages: GalleryItem[] = [
  {
    id: 1,
    src: '/images/veena-plain-ekaandam.jpg',
    alt: 'Plain Ekaandam Thanjavur Veena',
    caption: 'Plain Ekaandam Veena — Single-Piece Seasoned Jackwood',
    category: 'Classical Veenas',
  },
  {
    id: 2,
    src: '/images/veena-light-carved.jpg',
    alt: 'Light-Carved Ekaandam Veena',
    caption: 'Light-Carved Ekaandam Veena — Hand-Carved Floral Motifs',
    category: 'Carved Editions',
  },
  {
    id: 3,
    src: '/images/veena-deep-carved.jpg',
    alt: 'Full Deep-Carved Thanjavur Veena',
    caption: 'Full Deep-Carved Veena — Intricate Mythological Craftsmanship',
    category: 'Carved Editions',
  },
  {
    id: 4,
    src: '/images/veena-travel-joint.jpg',
    alt: 'Joint / Travel Veena',
    caption: 'Joint / Travel Veena — Two-Piece Dismantlable Design',
    category: 'Travel & Concert',
  },
  {
    id: 5,
    src: '/images/veena-madhura.jpg',
    alt: 'Madhura Veena',
    caption: 'Madhura Veena — Concert-Grade Sweet Resonance',
    category: 'Travel & Concert',
  },
];

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  };

  const current = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <p className="section-eyebrow">Visual Heritage</p>
        <h2 className="section-title">Our Gallery</h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="section-subtitle">
          Witness the beauty of Thanjavur craftsmanship — every Veena in our collection.
        </p>

        {/* Gallery Filter Tabs */}
        <div className="gallery-tabs">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              className={`gallery-tab${activeCategory === cat ? ' active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((img, index) => (
            <div
              key={img.id}
              className="gallery-item"
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
              aria-label={img.caption}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-category-pill">{img.category}</div>
              <div className="gallery-caption">
                <span>{img.caption}</span>
              </div>
              <div className="gallery-hover">
                <span className="gallery-zoom">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">✕</button>
          <button className="lightbox-nav lightbox-prev" onClick={showPrev} aria-label="Previous image">‹</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <p className="lightbox-caption">{current.caption}</p>
            <p className="lightbox-counter">
              {(lightboxIndex ?? 0) + 1} / {filteredImages.length}
            </p>
          </div>
          <button className="lightbox-nav lightbox-next" onClick={showNext} aria-label="Next image">›</button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
