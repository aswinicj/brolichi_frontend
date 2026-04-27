import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/hero.png';
import '../styles/Footer.css';

const Footer = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:8000/api/contact/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
        setTimeout(() => { setShowModal(false); setStatus('idle'); }, 2500);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inp = {
    padding: '11px 14px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '0.88rem',
    fontFamily: 'inherit',
    outline: 'none',
    width: '100%',
    color: '#111827',
  };

  return (
    <>
      {/* ── CTA SECTION ── */}
      <section className="footer-cta">
        <div className="footer-cta__inner">
          <h2 className="footer-cta__title">Ready to Start Your Project ?</h2>
          <p className="footer-cta__subtitle">
            Contact Brolichi today. Get a personalised quote for your build.
          </p>
          <div className="footer-cta__actions">
            <button
              onClick={() => setShowModal(true)}
              className="footer-cta__btn-primary"
              style={{ border: 'none', cursor: 'pointer' }}
            >
              Request a Quotation →
            </button>
            {/* ── UPDATED: navigate to /contact page ── */}
            <button
              onClick={() => navigate('/contact')}
              className="footer-cta__btn-outline"
              style={{ border: 'none', cursor: 'pointer' }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* ── MODAL ── */}
      {showModal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) { setShowModal(false); setStatus('idle'); }}}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            zIndex: 9999, display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: '20px'
          }}
        >
          <div style={{
            background: '#fff', borderRadius: '20px', padding: '40px',
            width: '100%', maxWidth: '540px', position: 'relative',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <button
              onClick={() => { setShowModal(false); setStatus('idle'); }}
              style={{
                position: 'absolute', top: '16px', right: '20px',
                background: 'none', border: 'none', fontSize: '1.6rem',
                cursor: 'pointer', color: '#94a3b8', lineHeight: 1
              }}
            >×</button>

            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0d1b3e', marginBottom: '4px' }}>
              Request a Quotation
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.83rem', marginBottom: '24px' }}>
              Fill in your details — we'll get back to you within 1 business day.
            </p>

            {status === 'success' && (
              <div style={{
                background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a',
                borderRadius: '10px', padding: '16px', textAlign: 'center',
                fontWeight: 700, fontSize: '0.9rem', marginBottom: '16px'
              }}>
                ✅ Submitted successfully! We'll be in touch soon.
              </div>
            )}

            {status === 'error' && (
              <div style={{
                background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626',
                borderRadius: '10px', padding: '16px', textAlign: 'center',
                fontWeight: 700, fontSize: '0.9rem', marginBottom: '16px'
              }}>
                ❌ Something went wrong. Please try again.
              </div>
            )}

            {status !== 'success' && (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <input name="name" value={formData.name} onChange={handleChange}
                    placeholder="Full Name *" required style={inp} />
                  <input name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="Phone Number *" required style={inp} />
                </div>
                <input name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="Email Address *" required style={inp} />
                <input name="company" value={formData.company} onChange={handleChange}
                  placeholder="Company / Organisation Name" style={inp} />
                <select name="service" value={formData.service} onChange={handleChange}
                  required style={inp}>
                  <option value="">Select Service *</option>
                  <option>Building Materials Supply</option>
                  <option>Transport & Logistics</option>
                  <option>Motor Vehicle Importation</option>
                  <option>Customs Clearing & Forwarding</option>
                  <option>Financial Services</option>
                </select>
                <textarea name="message" value={formData.message} onChange={handleChange}
                  placeholder="Your Message *" required rows={4}
                  style={{ ...inp, resize: 'vertical' }} />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  style={{
                    background: '#f5a623', border: 'none', color: '#0d1b3e',
                    fontWeight: 800, fontSize: '0.95rem', padding: '14px',
                    borderRadius: '10px', cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                    opacity: status === 'loading' ? 0.7 : 1, fontFamily: 'inherit'
                  }}
                >
                  {status === 'loading' ? 'Submitting...' : 'Submit Quotation Request →'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer__inner">

            <div>
              <div className="footer__logo-wrap">
                <div className="footer__logo-img">
                  <img src={logo} alt="Brolichi Logo" />
                </div>
              </div>
              <p className="footer__brand-desc">
                Your trusted partner in logistics & supply. Building trust through quality service across Zambia since 2022.
              </p>
              <div className="footer__socials">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer__social">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer__social">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer__social">
                  <i className="fab fa-x-twitter"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer__social">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="footer__col-title">Quick Links</h4>
              <ul className="footer__links">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/services', label: 'Services' },
                  { to: '/about', label: 'About Us' },
                  { to: '/testimonials', label: 'Testimonials' },
                  { to: '/careers', label: 'Careers' },
                  { to: '/contact', label: 'Contact Us' },
                ].map(l => (
                  <li key={l.to}>
                    <Link to={l.to} className="footer__link">
                      <i className="fas fa-chevron-right" style={{ fontSize: '0.65rem' }}></i>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer__col-title">Our Services</h4>
              <ul className="footer__links">
                {[
                  'Building Materials Supply',
                  'Transport & Logistics',
                  'Motor Vehicle Importation',
                  'Customs Clearing & Forwarding',
                  'Financial Services',
                ].map(s => (
                  <li key={s}>
                    <Link to="/services" className="footer__link">
                      <i className="fas fa-chevron-right" style={{ fontSize: '0.65rem' }}></i>
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer__col-title">Contact</h4>
              <div className="footer__contact-item">
                <i className="fas fa-map-marker-alt footer__contact-icon"></i>
                <div className="footer__contact-text">
                  Coppers Corner Building, Office No. 5, Ground Floor<br />
                  Independence Avenue, Solwezi, Northwest Province, Zambia
                </div>
              </div>
              <div className="footer__contact-item">
                <i className="fas fa-phone footer__contact-icon"></i>
                <div className="footer__contact-text">
                  <a href="tel:+260978400116">+260 978 400 116</a><br />
                  <a href="tel:+260760958585">+260 760 958 585</a>
                </div>
              </div>
              <div className="footer__contact-item">
                <i className="fas fa-envelope footer__contact-icon"></i>
                <div className="footer__contact-text">
                  <a href="mailto:admin@brolichi.com">admin@brolichi.com</a><br />
                  <a href="mailto:sales@brolichi.com">sales@brolichi.com</a>
                </div>
              </div>
            </div>

          </div>

          <div className="footer__bottom">
            <p className="footer__copy">
              &copy; {new Date().getFullYear()} Brolichi Creation Enterprise Limited. All rights reserved.
            </p>
            <div className="footer__bottom-links">
              <a href="#!" className="footer__bottom-link">Privacy Policy</a>
              <a href="#!" className="footer__bottom-link">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;