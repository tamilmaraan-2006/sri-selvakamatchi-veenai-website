import React, { useState } from 'react';
import { PageId } from '../App';
import { products } from '../data/products';
import './Products.css';

const categories = ['All', 'Classical', 'Premium', 'Travel', 'Special'];

interface ProductsProps {
  onNavigate: (page: PageId) => void;
}

const Products: React.FC<ProductsProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="products">
      {/* Background pattern */}
      <div className="products-bg-pattern" aria-hidden="true" />

      <div className="products-container">
        <p className="section-eyebrow">Our Collection</p>
        <h2 className="section-title">Handcrafted Veenas</h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="section-subtitle">
          Each instrument is a unique piece of living heritage — built to last a lifetime and sing for generations.
        </p>

        {/* Category Filter */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-tab${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="products-grid">
          {filtered.map((product) => (
            <article
              key={product.id}
              className={`product-card${hoveredId === product.id ? ' hovered' : ''}`}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {product.badge && (
                <div className={`product-badge badge-${product.badge.toLowerCase()}`}>
                  {product.badge}
                </div>
              )}

              <div className="product-img-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="product-img"
                />
                <div className="product-img-overlay">
                  <button
                    className="btn-outline overlay-btn"
                    onClick={() => onNavigate('gallery')}
                  >
                    🖼️ View in Gallery
                  </button>
                </div>
              </div>

              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-tamil">{product.tamilName}</p>
                <p className="product-desc">{product.description}</p>

                <div className="product-features">
                  {product.features.map((f) => (
                    <span key={f} className="feature-tag">✓ {f}</span>
                  ))}
                </div>

                <div className="product-footer">
                  <div className="product-craft">
                    <span className="craft-label">Thanjavur Craft</span>
                    <span className="craft-value">{product.craftNote}</span>
                  </div>
                  <button
                    className="btn-primary product-btn"
                    onClick={() => onNavigate('contact')}
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="products-cta">
          <p>Looking for a custom-built Veena or want to explore our visual archive?</p>
          <div className="products-cta-actions">
            <button
              className="btn-primary"
              onClick={() => onNavigate('contact')}
            >
              📞 Request Custom Order
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate('gallery')}
            >
              🖼️ Explore Full Gallery
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
