import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ── Reps Array ──
const reps = [
  {
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    bgImg: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    name: 'Francine Daka',
    role: 'Administrative Support',
    email: 'administrativesupport@brolichi.com',
  },
  {
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bgImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
    name: 'John Sakala',
    role: 'Building Officer',
    email: 'johns@brolichi.com',
  },
];

// ── Service Images ──
const svc1Img = 'https://brolichi.com/static/media/material4.57258635519a807d9df3.webp';
const svc2Img = 'https://brolichi.com/static/media/materials1.289d0c8a4b60c6eadc76.webp';
const svc3Img = 'https://brolichi.com/static/media/materials2.3b649c44d8121def62c7.webp';
const svc4Img = 'https://brolichi.com/static/media/materials003.30ab53fa536321ac8f4b.webp';
const svc5Img = 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80';

const serviceDetails = [
  {
    label: 'SERVICE RANGE 01',
    title: 'Building Materials Supply',
    desc: 'We provide a wide range of high-quality construction materials for residential, commercial, and industrial projects.',
    features: ['Cement & construction aggregates','Roofing sheets & structural timber','Bricks, blocks, & masonry materials','Paints, tiles, & finishing materials','Sand, gravel, & paving materials','Electrical & plumbing supplies'],
    img: svc1Img,
    serviceValue: 'Building Materials Supply',
  },
  {
    label: 'SERVICE RANGE 02',
    title: 'Transport & Logistics Services',
    desc: 'Our transport services ensure safe and timely delivery of construction materials and goods to project sites.',
    features: ['Transportation of construction materials','Reliable scheduling & tracking','Local & regional delivery services','Safe handling of fragile materials','Bulk cargo transport solutions','On-time project site delivery'],
    img: svc2Img,
    serviceValue: 'Transport & Logistics Services',
  },
  {
    label: 'SERVICE RANGE 03',
    title: 'Motor Vehicle Importation',
    desc: 'We assist individuals and businesses in importing motor vehicles from trusted international suppliers.',
    features: ['Importation of new & used vehicles','Compliance with import regulations','Vehicle sourcing from international markets','Safe & secure shipping arrangements','Import documentation support','Delivery coordination after arrival'],
    img: svc3Img,
    serviceValue: 'Motor Vehicle Importation',
  },
  {
    label: 'SERVICE RANGE 04',
    title: 'Customs Clearing & Forwarding',
    desc: 'Our customs clearing and forwarding services simplify international trade by handling documentation, customs procedures, and logistics.',
    features: ['Import & export customs clearance','Port handling & cargo inspection support','Documentation preparation & processing','Duty & tax processing assistance','Freight forwarding coordination','Efficient cargo release & delivery'],
    img: svc4Img,
    serviceValue: 'Customs Clearing & Forwarding',
  },
  {
    label: 'SERVICE RANGE 05',
    title: 'Financial Services',
    desc: 'We offer tailored financial solutions to help businesses and individuals manage their capital requirements.',
    features: ['Trade financing solutions','Invoice processing & management','Procurement finance support','Business credit facilitation','Payment plans for bulk orders','Financial advisory for projects'],
    img: svc5Img,
    serviceValue: 'Financial Services',
  },
];

// ── Style helpers ──
const labelStyle = {
  display: 'block', fontSize: '0.75rem', fontWeight: 700,
  color: '#374151', marginBottom: '6px', letterSpacing: '0.3px',
};
const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '8px',
  border: '1px solid #d1d5db', fontSize: '0.88rem',
  fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
};

const Services = () => {
  const [activeRep, setActiveRep] = useState(0);
  const [fade, setFade] = useState(true);

  // ── Modal State ──
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setActiveRep(prev => (prev + 1) % reps.length);
        setFade(true);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (i) => {
    setFade(false);
    setTimeout(() => { setActiveRep(i); setFade(true); }, 400);
  };

  const rep = reps[activeRep];

  const handleEnquire = (serviceValue) => {
    setSelectedService(serviceValue);
    setFormData({ name: '', company: '', email: '', phone: '', message: '' });
    setSubmitted(false);
    setError('');
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('http://127.0.0.1:8000/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: selectedService }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        setError(data?.message || 'Submission failed. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => { setModalOpen(false); setSubmitted(false); };

  return (
    <main className="page-wrapper">

      {/* ══ REP BANNER ══ */}
      <section style={{
        position: 'relative', minHeight: '480px',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: '48px', width: '50%',
          background: 'linear-gradient(160deg, #0a1a4a 0%, #0d2a80 100%)', zIndex: 0,
        }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.25 }}
            viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 120 }).map((_, i) => (
              <circle key={i}
                cx={20 + (i % 20) * 24 + (Math.floor(i / 20) % 2) * 12}
                cy={30 + Math.floor(i / 20) * 60}
                r="2.5" fill="#60a5fa" opacity="0.5" />
            ))}
            {[[60,80,180,120],[180,120,300,160],[300,160,420,100],[60,180,180,240],[180,240,300,160],[300,260,420,200]].map(([x1,y1,x2,y2],i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="0.8" opacity="0.3"/>
            ))}
          </svg>
          <div style={{
            position: 'absolute', top: 0, right: '-60px', bottom: 0, width: '120px',
            background: 'linear-gradient(160deg, #0a1a4a 0%, #0d2a80 100%)',
            borderRadius: '0 60% 40% 0 / 0 50% 50% 0',
          }} />
        </div>

        <div style={{
          position: 'absolute', top: 0, right: 0, bottom: '48px', width: '55%',
          background: 'linear-gradient(135deg, #e8edf5 0%, #f0f4fb 100%)', zIndex: 0, overflow: 'hidden',
        }}>
          <img src={rep.bgImg} alt="" style={{
            position: 'absolute', right: 0, bottom: 0,
            height: '100%', width: 'auto', objectFit: 'cover',
            opacity: fade ? 0.15 : 0, filter: 'grayscale(30%)', transition: 'opacity 0.4s ease',
          }} />
        </div>

        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '48px',
          background: '#05102a', zIndex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 40px', fontSize: '0.72rem', color: '#94a3b8',
        }}>
          <span>Coppers Corner Building, Office No. 5, Ground Floor Independence Avenue, Solwezi, Northwest Province, Zambia</span>
          <span>admin@brolichi.com &nbsp;|&nbsp; administrativesupport@brolichi.com</span>
        </div>

        <div style={{
          position: 'relative', zIndex: 2,
          display: 'grid', gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center', gap: '20px',
          padding: '40px 60px 80px', minHeight: '480px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: 240, height: 300,
              borderRadius: '48% 52% 45% 55% / 40% 40% 60% 60%',
              overflow: 'hidden', border: '5px solid #3b82f6',
              boxShadow: '0 0 0 10px rgba(59,130,246,0.15), 0 8px 40px rgba(59,130,246,0.25)',
              opacity: fade ? 1 : 0, transition: 'opacity 0.4s ease',
            }}>
              <img src={rep.img} alt={rep.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            </div>
          </div>

          <div style={{
            background: 'rgba(8,18,50,0.88)', border: '1px solid rgba(59,130,246,0.2)',
            borderRadius: '14px', padding: '22px 26px', minWidth: '210px', backdropFilter: 'blur(8px)',
          }}>
            <p style={{ color: '#94a3b8', fontSize: '0.73rem', marginBottom: '2px', fontWeight: 600, letterSpacing: '0.5px' }}>What We Do</p>
            <p style={{ color: '#fff', fontWeight: 800, fontSize: '1rem', marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>Our Services</p>
            {['1 Supply of Building Materials','2 Transport Services','3 Importation of Motor Vehicles','4 Customs Clearing and Forwarding','5 Financial Services'].map((item, i) => (
              <p key={i} style={{ color: '#cbd5e1', fontSize: '0.78rem', marginBottom: '7px', lineHeight: 1.4 }}>{item}</p>
            ))}
          </div>

          <div style={{ paddingLeft: '32px', opacity: fade ? 1 : 0, transition: 'opacity 0.4s ease' }}>
            <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0f2060', lineHeight: 1.05, marginBottom: '6px', fontFamily: 'Georgia, serif' }}>
              {rep.name}
            </h2>
            <p style={{ color: '#dc2626', fontWeight: 800, fontSize: '1.3rem', marginBottom: '8px', fontStyle: 'italic' }}>{rep.role}</p>
            <p style={{ color: '#374151', fontSize: '1rem', marginBottom: '36px' }}>{rep.email}</p>

            <div style={{ display: 'inline-flex', borderRadius: '50px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(30,64,175,0.25)', marginBottom: '20px' }}>
              <Link to="/contact" style={{
                background: '#16a34a', color: '#fff', padding: '16px 30px',
                fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem',
                display: 'inline-flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap',
              }}>
                → Contact Us
              </Link>
              <div style={{
                background: '#1d4ed8', color: '#fff', padding: '16px 36px',
                fontWeight: 800, fontSize: '1.15rem', letterSpacing: '1px', display: 'flex', alignItems: 'center',
              }}>
                +260 978400116
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              {reps.map((_, i) => (
                <button key={i} onClick={() => handleDotClick(i)} style={{
                  width: i === activeRep ? '28px' : '10px', height: '10px',
                  borderRadius: '5px', border: 'none',
                  background: i === activeRep ? '#1d4ed8' : '#93c5fd',
                  cursor: 'pointer', transition: 'all 0.3s ease', padding: 0,
                }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE OFFER heading ── */}
      <div style={{ background: '#f8fafc', padding: '56px 0 0' }}>
        <div className="container">
          <span className="section-label">WHAT WE OFFER</span>
          <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0d1b3e', margin: '8px 0 4px' }}>Our Services</h2>
          <p style={{ fontWeight: 700, color: '#1e3a7b', fontSize: '1.1rem', marginBottom: '6px' }}>
            Quality building materials for homes, shops, and projects of all sizes
          </p>
          <p style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: '56px' }}>
            Quality building materials for homes, shops, and projects of all sizes – reliably sourced and ready to supply.
          </p>
        </div>
      </div>

      {/* ── Service Details ── */}
      <section style={{ padding: '0 0 80px', background: '#f8fafc' }}>
        <div className="container">
          {serviceDetails.map((svc, i) => (
            <div key={i} className={`service-detail${i % 2 !== 0 ? ' service-detail--reverse' : ''}`}>
              <div>
                <p className="service-detail__label">{svc.label}</p>
                <h2 className="service-detail__title">{svc.title}</h2>
                <p className="service-detail__desc">{svc.desc}</p>
                <div className="service-detail__features">
                  {svc.features.map((f, j) => (
                    <div key={j} className="service-detail__feature">
                      <i className="fas fa-check-circle service-detail__feature-icon"></i>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => handleEnquire(svc.serviceValue)}
                  className="btn-dark"
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  Enquire Now <i className="fas fa-arrow-right"></i>
                </button>
              </div>
              <div className="service-detail__img">
                <img src={svc.img} alt={svc.title} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ ENQUIRY MODAL ══ */}
      {modalOpen && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(5,16,42,0.75)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
          }}
        >
          <div style={{
            background: '#fff', borderRadius: '20px', width: '100%', maxWidth: '520px',
            boxShadow: '0 24px 80px rgba(0,0,0,0.35)', overflow: 'hidden', animation: 'slideUp 0.3s ease',
          }}>

            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #0a1a4a 0%, #1d4ed8 100%)',
              padding: '24px 28px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
            }}>
              <div>
                <p style={{ color: '#93c5fd', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Enquiry Form
                </p>
                <h3 style={{ color: '#fff', fontWeight: 900, fontSize: '1.25rem', margin: 0 }}>
                  {selectedService}
                </h3>
              </div>
              <button onClick={closeModal} style={{
                background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff',
                width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer',
                fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>✕</button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '28px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{
                    width: '64px', height: '64px', background: '#dcfce7', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px', fontSize: '1.8rem',
                  }}>✅</div>
                  <h4 style={{ color: '#15803d', fontWeight: 800, fontSize: '1.1rem', marginBottom: '8px' }}>
                    Enquiry Submitted!
                  </h4>
                  <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '24px' }}>
                    We've received your enquiry for <strong>{selectedService}</strong>. Our team will contact you shortly.
                  </p>
                  <button onClick={closeModal} style={{
                    background: '#1d4ed8', color: '#fff', border: 'none',
                    padding: '12px 28px', borderRadius: '8px', fontWeight: 700,
                    cursor: 'pointer', fontSize: '0.9rem',
                  }}>Close</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input name="name" value={formData.name} onChange={handleChange}
                        required placeholder="John Sakala" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Company</label>
                      <input name="company" value={formData.company} onChange={handleChange}
                        placeholder="Company name" style={inputStyle} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange}
                        required placeholder="you@example.com" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Phone *</label>
                      <input name="phone" value={formData.phone} onChange={handleChange}
                        required placeholder="+260 97..." style={inputStyle} />
                    </div>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={labelStyle}>Service</label>
                    <input value={selectedService} readOnly
                      style={{ ...inputStyle, background: '#f1f5f9', color: '#64748b' }} />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange}
                      required placeholder="Tell us about your requirements..."
                      rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                  </div>

                  {error && (
                    <p style={{ color: '#dc2626', fontSize: '0.82rem', marginBottom: '12px', background: '#fef2f2', padding: '10px 14px', borderRadius: '8px' }}>
                      ⚠ {error}
                    </p>
                  )}

                  <button type="submit" disabled={submitting} style={{
                    width: '100%', background: submitting ? '#93c5fd' : '#1d4ed8',
                    color: '#fff', border: 'none', padding: '14px', borderRadius: '10px',
                    fontWeight: 800, fontSize: '1rem',
                    cursor: submitting ? 'not-allowed' : 'pointer', transition: 'background 0.2s',
                  }}>
                    {submitting ? 'Submitting…' : 'Submit Enquiry →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

    </main>
  );
};

export default Services;