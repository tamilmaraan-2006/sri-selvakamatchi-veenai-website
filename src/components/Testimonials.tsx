import React, { useState } from 'react';
import { testimonials } from '../data/products';
import './Testimonials.css';

const Stars: React.FC<{ count: number }> = ({ count }) => (
  <div className="stars" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < count ? 'star filled' : 'star'}>★</span>
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-container">
        <p className="section-eyebrow">Customer Stories</p>
        <h2 className="section-title">What Our Musicians Say</h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="section-subtitle">
          Trusted by concert artists, students, and collectors across the globe.
        </p>

        {/* Desktop: All cards grid */}
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-quote-mark">"</div>
              <Stars count={t.rating} />
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initial}</div>
                <div>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-location">📍 {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="testimonials-carousel">
          <div className="carousel-track">
            <div className="testimonial-card">
              <div className="testimonial-quote-mark">"</div>
              <Stars count={testimonials[active].rating} />
              <p className="testimonial-text">{testimonials[active].text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonials[active].initial}</div>
                <div>
                  <p className="testimonial-name">{testimonials[active].name}</p>
                  <p className="testimonial-location">📍 {testimonials[active].location}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={prev} aria-label="Previous">‹</button>
            <div className="carousel-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot${i === active ? ' active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="carousel-btn" onClick={next} aria-label="Next">›</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
