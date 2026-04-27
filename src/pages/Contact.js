import React, { useState } from 'react';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const branches = [
  { name: 'MANYINGA',    branch: '+260 750 369 595' },
  { name: 'MAZABUKA',   branch: '+260 573 854 437' },
  { name: 'MUFUMBWE',   branch: '+260 750 369 908' },
  { name: 'KABOMPO',    branch: '+260 750 368 867' },
  { name: 'MUMBEJI',    branch: '+260 750 369 338' },
  { name: 'ZAMBEZI',    branch: '+260 750 369 937' },
  { name: 'CHIYEKI',    branch: '+260 750 368 845' },
  { name: 'CHAVUMA',    branch: '+260 750 369 078' },
  { name: 'MANYAMA',    branch: '+260 750 371 538' },
  { name: 'KISASA',     branch: '+260 750 371 601' },
  { name: 'MWINILUNGA', branch: '+260 750 369 566' },
];

const zambezi    = ['Mufumbwe', 'Manyinga', 'Kabompo', 'Mumbezhi', 'Zambezi', 'Chiyeki', 'Chavuma'];
const mwinilunga = ['Manyama', 'Kalumbila North', 'Kisasa', 'Mwinilunga'];

const INITIAL = { name: '', company: '', email: '', phone: '', service: '', message: '' };

const Contact = () => {
  const [form, setForm]         = useState(INITIAL);
  const [status, setStatus]     = useState('idle');
  const [errors, setErrors]     = useState({});
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Name is required';
    if (!form.email.trim())   errs.email   = 'Email is required';
    if (!form.phone.trim())   errs.phone   = 'Phone is required';
    if (!form.service.trim()) errs.service = 'Please select a service';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');
    try {
      const res = await fetch(`${BASE_URL}/api/contact/contact/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setForm(INITIAL);
      setTimeout(() => { setShowModal(false); setStatus('idle'); }, 2000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const openModal = () => {
    setForm(INITIAL);
    setErrors({});
    setStatus('idle');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setStatus('idle');
    setErrors({});
  };

  const inp = (field) => ({
    width: '100%', padding: '12px 14px', borderRadius: 8,
    border: `1px solid ${errors[field] ? '#dc2626' : '#d1d5db'}`,
    fontSize: '0.9rem', fontFamily: 'Montserrat, sans-serif',
    outline: 'none', boxSizing: 'border-box',
  });

  return (
    <main className="page-wrapper">

      {/* ── HERO ── */}
      <section style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#111827', marginBottom: 16 }}>
            Contact Us
          </h1>
          <p style={{ color: '#374151', fontSize: '1rem', lineHeight: 1.7 }}>
            We're here to help. Get in touch with our team today.
          </p>
        </div>
      </section>

      {/* ── CONTACT DETAILS + LET'S CONNECT ── */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>

            {/* LEFT */}
            <div>
              <span style={{ color: '#f5a623', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase' }}>CONTACT DETAILS</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '1.8rem', color: '#111827', margin: '12px 0 8px' }}>Let's Talk Business</h2>
              <p style={{ color: '#6b7280', marginBottom: 36, lineHeight: 1.7 }}>Our team is available during business hours and will respond to all enquiries promptly.</p>

              {[
                { icon: 'fas fa-map-marker-alt', title: 'Physical Address', content: 'Solwezi, Zambia' },
                { icon: 'fas fa-phone',          title: 'Head Office Number', content: '+260 97 840 0116' },
              ].map(item => (
                <div key={item.title} style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: '#1e2d4d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff' }}>
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#111827', marginBottom: 4 }}>{item.title}</div>
                    <div style={{ color: '#6b7280', fontSize: '0.88rem' }}>{item.content}</div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: '#1e2d4d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff' }}>
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#111827', marginBottom: 10 }}>Emails</div>
                  {[
                    { mail: 'admin@brolichi.com',                 note: 'For administrative and legal purposes' },
                    { mail: 'administrativesupport@brolichi.com', note: 'For administrative support purposes' },
                    { mail: 'sales@brolichi.com',                 note: 'For sales inquiries' },
                  ].map(e => (
                    <div key={e.mail} style={{ marginBottom: 8 }}>
                      <a href={`mailto:${e.mail}`} style={{ color: '#f5a623', fontSize: '0.88rem', fontWeight: 600, textDecoration: 'none' }}>{e.mail}</a>
                      <div style={{ color: '#9ca3af', fontSize: '0.78rem' }}>{e.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Let's connect card */}
            <div style={{ background: '#f8fafc', borderRadius: 20, padding: '48px 40px', border: '1px solid #e5e7eb', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 180, height: 180, opacity: 0.12 }}>
                <svg viewBox="0 0 200 200"><polygon points="0,200 100,0 200,200" fill="#f5a623"/><polygon points="50,200 150,50 200,200" fill="#f5a623"/><polygon points="100,200 180,80 200,200" fill="#f5a623"/></svg>
              </div>
              <div style={{ width: 72, height: 72, borderRadius: 16, background: 'linear-gradient(135deg,#f5a623,#e8942a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', color: '#fff', marginBottom: 24, boxShadow: '0 8px 24px rgba(245,166,35,0.35)' }}>
                <i className="fas fa-envelope"></i>
              </div>
              <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '1.5rem', color: '#111827', marginBottom: 12 }}>Let's connect</h3>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 28 }}>Contact us today to learn more about our services and how we can help your business grow.</p>

              {/* ── UPDATED: mailto link → modal button ── */}
              <button
                onClick={openModal}
                style={{ background: '#f5a623', color: '#fff', border: 'none', borderRadius: 50, padding: '14px 32px', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                Contact us <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE COVERAGE ── */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span style={{ color: '#f5a623', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase' }}>OUR ROUTES</span>
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '2.2rem', color: '#111827', margin: '12px 0 12px' }}>Service Coverage</h2>
            <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>We provide extensive coverage across the Zambezi and Mwinilunga routes.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, maxWidth: 800, margin: '0 auto' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#f5a623', fontSize: '1.2rem' }}></i>
                <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#111827' }}>Zambezi Route</h3>
              </div>
              {zambezi.map(z => (
                <div key={z} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <i className="fas fa-map-pin" style={{ color: '#f5a623', fontSize: '0.9rem' }}></i>
                  <span style={{ color: '#374151', fontSize: '0.92rem' }}>{z}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#f5a623', fontSize: '1.2rem' }}></i>
                <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#111827' }}>Mwinilunga Route</h3>
              </div>
              {mwinilunga.map(m => (
                <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <i className="fas fa-map-pin" style={{ color: '#f5a623', fontSize: '0.9rem' }}></i>
                  <span style={{ color: '#374151', fontSize: '0.92rem' }}>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BRANCH DIRECTORY ── */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span style={{ color: '#f5a623', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase' }}>OUR BRANCHES</span>
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '2.2rem', color: '#111827', margin: '12px 0 0' }}>Branch Directory</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
            {branches.map(b => (
              <div key={b.name} style={{ background: '#fff', borderRadius: 12, padding: '24px 20px', border: '1px solid #e5e7eb' }}>
                <h4 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#111827', marginBottom: 8 }}>{b.name}</h4>
                <div style={{ width: 32, height: 3, background: '#f5a623', borderRadius: 2, marginBottom: 16 }} />
                <div style={{ fontSize: '0.82rem', color: '#374151', lineHeight: 2 }}>
                  <div><span style={{ fontWeight: 600 }}>Branch Contact:</span> {b.branch}</div>
                  <div><span style={{ fontWeight: 600 }}>Head Office:</span> +260 978 400 116</div>
                  <div><span style={{ fontWeight: 600 }}>Email:</span> <a href="mailto:sales@brolichi.com" style={{ color: '#6b7280', textDecoration: 'none' }}>sales@brolichi.com</a></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOOGLE MAP ── */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <iframe
              title="Brolichi Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3867.8!2d26.3997!3d-12.1831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19637b1c1df1f16b%3A0x505fc671d3f0e68!2sBrolichi%20Creation%20Enterprise%20Limited!5e0!3m2!1sen!2szm!4v1714123456789!5m2!1sen!2szm"
              width="100%" height="450"
              style={{ border: 'none', display: 'block' }}
              allowFullScreen="" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM (page-level) ── */}
      <section style={{ padding: '0 0 80px', background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '1.8rem', color: '#111827', marginBottom: 8, textAlign: 'center' }}>Send Us a Message</h2>
          <p style={{ color: '#6b7280', textAlign: 'center', marginBottom: 32 }}>Fill in the form and we'll respond within 24 hours.</p>

          {status === 'success' && !showModal && (
            <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: '20px 24px', marginBottom: 24 }}>
              <p style={{ color: '#15803d', fontWeight: 700, margin: 0 }}>Message sent successfully!</p>
              <p style={{ color: '#166534', fontSize: '0.85rem', margin: '4px 0 0' }}>We'll get back to you within 24 hours.</p>
            </div>
          )}
          {status === 'error' && !showModal && (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '20px 24px', marginBottom: 24 }}>
              <p style={{ color: '#dc2626', fontWeight: 700, margin: 0 }}>Something went wrong.</p>
              <p style={{ color: '#991b1b', fontSize: '0.85rem', margin: '4px 0 0' }}>Please email us at sales@brolichi.com</p>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inp('name')} />
                {errors.name && <p style={{ color: '#dc2626', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.name}</p>}
              </div>
              <div>
                <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Company</label>
                <input name="company" value={form.company} onChange={handleChange} placeholder="Optional" style={inp('company')} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" style={inp('email')} />
                {errors.email && <p style={{ color: '#dc2626', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.email}</p>}
              </div>
              <div>
                <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+260 ..." style={inp('phone')} />
                {errors.phone && <p style={{ color: '#dc2626', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.phone}</p>}
              </div>
            </div>
            <div>
              <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Service *</label>
              <select name="service" value={form.service} onChange={handleChange} style={{ ...inp('service'), background: '#fff', cursor: 'pointer' }}>
                <option value="">Select a service...</option>
                <option value="Building Materials Supply">Building Materials Supply</option>
                <option value="Transport & Logistics Services">Transport &amp; Logistics Services</option>
                <option value="Motor Vehicle Importation">Motor Vehicle Importation</option>
                <option value="Customs Clearing & Forwarding">Customs Clearing &amp; Forwarding</option>
                <option value="Financial Services">Financial Services</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
              {errors.service && <p style={{ color: '#dc2626', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.service}</p>}
            </div>
            <div>
              <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your project..." style={{ ...inp('message'), resize: 'vertical' }} />
              {errors.message && <p style={{ color: '#dc2626', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.message}</p>}
            </div>
            <button type="submit" disabled={status === 'loading'} style={{
              background: status === 'loading' ? '#6b7280' : '#f5a623',
              color: '#fff', padding: '16px 32px', borderRadius: 50,
              border: 'none', fontFamily: 'Montserrat,sans-serif',
              fontWeight: 800, fontSize: '0.95rem',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer', width: '100%',
            }}>
              {status === 'loading' ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </section>

      {/* ── MODAL ── */}
      {showModal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
        >
          <div style={{ background: '#fff', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 520, position: 'relative', boxShadow: '0 20px 60px rgba(0,0,0,0.25)', maxHeight: '90vh', overflowY: 'auto' }}>

            {/* Close */}
            <button
              onClick={closeModal}
              style={{ position: 'absolute', top: 16, right: 20, background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280', lineHeight: 1 }}
            >×</button>

            <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '1.4rem', color: '#111827', marginBottom: 6 }}>Send Us a Message</h3>
            <p style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: 24 }}>We'll respond within 24 hours.</p>

            {/* Success */}
            {status === 'success' && (
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: '16px 20px', marginBottom: 20, textAlign: 'center' }}>
                <p style={{ color: '#15803d', fontWeight: 700, margin: 0, fontSize: '1rem' }}>✅ Message sent successfully!</p>
                <p style={{ color: '#166534', fontSize: '0.82rem', margin: '6px 0 0' }}>We'll get back to you within 24 hours.</p>
              </div>
            )}

            {/* Error */}
            {status === 'error' && (
              <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, padding: '16px 20px', marginBottom: 20 }}>
                <p style={{ color: '#dc2626', fontWeight: 700, margin: 0 }}>Something went wrong. Please try again.</p>
              </div>
            )}

            {/* Form fields — hide after success */}
            {status !== 'success' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inp('name')} />
                    {errors.name && <p style={{ color: '#dc2626', fontSize: '0.73rem', margin: '3px 0 0' }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+260 ..." style={inp('phone')} />
                    {errors.phone && <p style={{ color: '#dc2626', fontSize: '0.73rem', margin: '3px 0 0' }}>{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" style={inp('email')} />
                  {errors.email && <p style={{ color: '#dc2626', fontSize: '0.73rem', margin: '3px 0 0' }}>{errors.email}</p>}
                </div>
                <div>
                  <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Company</label>
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Optional" style={inp('company')} />
                </div>
                <div>
                  <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Service *</label>
                  <select name="service" value={form.service} onChange={handleChange} style={{ ...inp('service'), background: '#fff', cursor: 'pointer' }}>
                    <option value="">Select a service...</option>
                    <option value="Building Materials Supply">Building Materials Supply</option>
                    <option value="Transport & Logistics Services">Transport & Logistics Services</option>
                    <option value="Motor Vehicle Importation">Motor Vehicle Importation</option>
                    <option value="Customs Clearing & Forwarding">Customs Clearing & Forwarding</option>
                    <option value="Financial Services">Financial Services</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  {errors.service && <p style={{ color: '#dc2626', fontSize: '0.73rem', margin: '3px 0 0' }}>{errors.service}</p>}
                </div>
                <div>
                  <label style={{ fontFamily: 'Montserrat,sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#374151', display: 'block', marginBottom: 5 }}>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your project..." style={{ ...inp('message'), resize: 'vertical' }} />
                  {errors.message && <p style={{ color: '#dc2626', fontSize: '0.73rem', margin: '3px 0 0' }}>{errors.message}</p>}
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={status === 'loading'}
                  style={{ background: status === 'loading' ? '#6b7280' : '#f5a623', color: '#fff', padding: '14px 32px', borderRadius: 50, border: 'none', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.9rem', cursor: status === 'loading' ? 'not-allowed' : 'pointer', width: '100%', marginTop: 4 }}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message →'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </main>
  );
};

export default Contact;