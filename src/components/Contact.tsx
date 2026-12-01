import React, { useState } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello Sri Selvakamatchi Veenai,`,
      `Name: ${form.name || '-'}`,
      `Phone: ${form.phone || '-'}`,
      `Email: ${form.email || '-'}`,
      `Interested In: ${form.subject || 'General Enquiry'}`,
      `Message: ${form.message || '-'}`,
    ];
    return `https://wa.me/917708364112?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/sivakumar07112k3@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Veenai Enquiry from ${form.name}`,
          name: form.name,
          phone: form.phone,
          email: form.email,
          subject: form.subject || 'General Enquiry',
          message: form.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send');
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Could not send email automatically. Please click "Send via WhatsApp" below or email sivakumar07112k3@gmail.com directly.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <p className="section-eyebrow">
          Get in Touch
        </p>
        <h2 className="section-title">
          Contact Us
        </h2>
        <div className="gold-divider">
          <div className="diamond" />
        </div>
        <p className="section-subtitle">
          Enquire about our instruments, place a custom order, or simply say hello.
          We respond within 24 hours.
        </p>

        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info">
            <h3 className="contact-info-title">Visit Us</h3>

            <div className="contact-detail">
              <span className="contact-detail-icon">📍</span>
              <div>
                <p className="detail-label">Address</p>
                <p className="detail-value">
                  Vethavalli Street,<br />
                  Thanjavur, Tamil Nadu
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">📞</span>
              <div>
                <p className="detail-label">Phone / WhatsApp</p>
                <a href="tel:+917708364112" className="detail-link">7708364112</a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">✉️</span>
              <div>
                <p className="detail-label">Email</p>
                <a href="mailto:sivakumar07112k3@gmail.com" className="detail-link">
                  sivakumar07112k3@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">🕐</span>
              <div>
                <p className="detail-label">Working Hours</p>
                <p className="detail-value">Mon – Sat: 9:00 AM – 7:00 PM</p>
                <p className="detail-value">Sunday: 10:00 AM – 4:00 PM</p>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://wa.me/917708364112" className="social-btn whatsapp" target="_blank" rel="noreferrer">
                💬 WhatsApp
              </a>
              <a href="tel:+917708364112" className="social-btn phone">
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">🎵</div>
                <h3>Thank You!</h3>
                <p>
                  Your enquiry has been sent to <strong>sivakumar07112k3@gmail.com</strong>. Our team will get back to you within 24 hours.
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="btn-primary" onClick={handleReset}>
                    Send Another Message
                  </button>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn whatsapp"
                  >
                    💬 Also Send on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 xxxxx xxxxx"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">I'm interested in</label>
                  <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select a topic…</option>
                    <option value="Plain Ekaandam Veena">Plain Ekaandam Veena</option>
                    <option value="Carved Veena">Carved Veena</option>
                    <option value="Travel / Joint Veena">Travel / Joint Veena</option>
                    <option value="Madhura Veena">Madhura Veena</option>
                    <option value="Repair">Repair &amp; Restoration</option>
                    <option value="Custom Order">Custom Order</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about what you're looking for…"
                    required
                  />
                </div>

                {errorMsg && (
                  <p style={{ color: '#9c1c28', fontSize: '0.95rem', fontWeight: 700 }}>
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="btn-primary form-submit" disabled={sending}>
                  {sending ? 'Sending Enquiry…' : 'Send Enquiry to Email'}
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn whatsapp"
                  style={{ justifyContent: 'center', width: '100%' }}
                >
                  💬 Send Enquiry via WhatsApp (7708364112)
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
