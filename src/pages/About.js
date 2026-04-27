import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/About.css';

// ✅ இதை போடு
const jacksonImg = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80';
const francineImg = 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80';
const philimonImg = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80';
const teamImg = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80';
const ops1Img = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80';
const ops2Img = 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80';
const About = () => {
  return (
    <>
      {/* ── 1. HERO ── */}<br></br><br></br>
      <section className="about-hero">
        <div className="about-hero__inner">
          <p className="about-hero__label">OUR STORY</p>
          <h1 className="about-hero__title">About Us</h1>
          <p className="about-hero__subtitle">
            Over a decade of supplying quality building materials with integrity,
            reliability, and care.
          </p>
        </div>
      </section>

      {/* ── 2. HERITAGE / WHO WE ARE ── */}
      <section className="about-heritage">
        <div className="about-heritage__inner">
          <div className="about-heritage__img-col">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
              alt="Brolichi team meeting"
              className="about-heritage__img"
            />
          </div>
          <div className="about-heritage__body">
            <p className="about-heritage__sublabel">OUR HERITAGE</p>
            <h2 className="about-heritage__title">A Journey of Vision and Resilience</h2>
            <p className="about-heritage__text">
              Founded in 2022 in Solwezi, Zambia, Brolichi was built on a simple but powerful
              belief — that every client deserves reliable, high-quality service delivered with
              integrity.
            </p>
            <p className="about-heritage__text">
              What started as a focused building materials supplier has grown into a multi-service
              enterprise spanning transport and logistics, motor vehicle importation, customs
              clearing and forwarding, and financial services — serving clients across Zambia from
              Solwezi, Kitwe, and Lusaka.
            </p>
            <div className="about-heritage__stats">
              <div className="about-heritage__stat">
                <div className="about-heritage__stat-num">3+</div>
                <div className="about-heritage__stat-label">Years in business, growing strong since 2022</div>
              </div>
              <div className="about-heritage__stat">
                <div className="about-heritage__stat-num">ZMW 8.9M+</div>
                <div className="about-heritage__stat-label">Delivered in government building material supplies</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. STRATEGIC FORESIGHT — Mission & Vision ── */}
      <section className="about-strategic">
        <div className="about-strategic__inner">
          <h2 className="about-strategic__title">Strategic Foresight</h2>
          <p className="about-strategic__subtitle">
            Driving progress through excellence and unwavering dedication.
          </p>
          <div className="about-strategic__grid">
            <div className="about-mv-card">
              <div className="about-mv-card__icon about-mv-card__icon--mission">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                </svg>
              </div>
              <h3 className="about-mv-card__title">Our Mission</h3>
              <p className="about-mv-card__text">
                To deliver high-quality services that enhance our clients' operations while
                fostering growth and development in the communities we serve.
              </p>
            </div>
            <div className="about-mv-card">
              <div className="about-mv-card__icon about-mv-card__icon--vision">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="about-mv-card__title">Our Vision</h3>
              <p className="about-mv-card__text">
                To be a trusted partner in building and logistics solutions by consistently
                providing reliable and efficient services tailored to meet the unique needs
                of our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. FOUNDATIONS — Core Values ── */}
      <section className="about-foundations">
        <div className="about-foundations__inner">
          <div className="about-foundations__left">
            <p className="about-foundations__label">FOUNDATIONS</p>
            <h2 className="about-foundations__title">The values that define our character.</h2>
          </div>
          <div className="about-foundations__right">
            <p className="about-foundations__desc">
              A framework of principles that guide every decision and interaction within our organization.
            </p>
          </div>
        </div>
        <div className="about-foundations__values">
          {[
            { num: '01', title: 'Uncompromising Integrity', desc: 'We adhere to the highest ethical standards, ensuring transparency and honesty in all our dealings.' },
            { num: '02', title: 'Radical Innovation', desc: 'We embrace change and foster a culture where creative thinking leads to groundbreaking solutions.' },
            { num: '03', title: 'Collective Excellence', desc: 'Our success is built on the diverse talents of our team and the synergy of our collaborative efforts.' },
          ].map(v => (
            <div className="about-value-item" key={v.num}>
              <div className="about-value-item__num">{v.num}</div>
              <h3 className="about-value-item__title">{v.title}</h3>
              <p className="about-value-item__desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. KEY MILESTONES ── */}
      <section className="about-milestones">
        <div className="about-milestones__inner">
          <h2 className="about-milestones__title">Key Milestones</h2>
          <div className="about-milestones__timeline">
            <div className="about-milestones__line">
              {[0, 1, 2, 3].map(i => (
                <div className="about-milestones__dot" key={i} />
              ))}
            </div>
            <div className="about-milestones__grid">
              {[
                { year: '2022', title: 'Founded Brolichi', desc: 'Founded and registered in Solwezi, Zambia, with a clear mission...', active: false },
                { year: '2023', title: 'Growth Expanded operations across Zambia', desc: 'Launched financial services as a mobile money distribution hub for local and international MNOs and fintech companies.', active: false },
                { year: '2024', title: 'Government contracts Secured major government school supply', desc: 'Partnered with ZEEL and ZEEP government projects to supply building materials to schools across Zambia, demonstrating our capacity for large-scale, quality-assured procurement.', active: true },
                { year: '2025', title: 'Milestone Over ZMW 8.9 million in government supplies delivered', desc: 'Reached a landmark figure in general supplies of building materials to government schools under ZEEL and ZEEP projects as of October 2025.', active: false },
              ].map(m => (
                <div className="about-milestone-item" key={m.year}>
                  <div className={`about-milestone-item__year${m.active ? ' active' : ''}`}>{m.year}</div>
                  <h4 className={`about-milestone-item__title${m.active ? ' active' : ''}`}>{m.title}</h4>
                  <p className="about-milestone-item__desc">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. LEADERSHIP ── */}
      <section className="about-leadership">
        <div className="about-leadership__inner">
          <h2 className="about-leadership__title">Our Leadership</h2>
          <p className="about-leadership__subtitle">
            Our executive team combines decades of experience across diverse industries to steer our vision into the future.
          </p>
          <div className="about-leadership__grid">
            {[
              { img: jacksonImg, name: 'Jackson', role: 'FOUNDER' },
              { img: francineImg, name: 'Francine', role: 'ADMINISTRATIVE OFFICER' },
              { img: philimonImg, name: 'Philimon', role: 'SENIOR ACCOUNTANT' },
              { img: teamImg, name: 'Brolichi Team', role: 'LEADERSHIP TEAM' },
            ].map(p => (
              <div className="about-leader-card" key={p.name}>
                <div className="about-leader-card__img-wrap">
                  <img src={p.img} alt={p.name} className="about-leader-card__img" />
                </div>
                <div className="about-leader-card__info">
                  <h4 className="about-leader-card__name">{p.name}</h4>
                  <p className="about-leader-card__role">{p.role}</p>
                  <div className="about-leader-card__links">
                    <a href="#!" className="about-leader-card__link" aria-label="LinkedIn">
                      <i className="fas fa-link"></i>
                    </a>
                    <a href="mailto:admin@brolichi.com" className="about-leader-card__link" aria-label="Email">
                      <i className="fas fa-envelope"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. OPERATIONS IN ACTION ── */}
      {/* ── 7. OPERATIONS IN ACTION ── */}
      <section className="about-operations">
        <div className="about-operations__inner">
          <h2 className="about-operations__title">OUR OPERATIONS IN ACTION</h2>
          <p className="about-operations__subtitle">Seeing the Quality and Precision</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '24px',
            marginTop: '48px',
          }}>

            {/* ── Card 1: Building Materials ── */}
            <div style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              height: '520px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}>
              <img
                src="https://brolichi.com/static/media/material4.57258635519a807d9df3.webp"
                alt="Premium Building Materials"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />

              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)',
              }} />

              {/* Center circular logo badge */}
              <div style={{
                position: 'absolute',
                top: '42%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 200, height: 200,
                borderRadius: '50%',
                background: 'rgba(13,27,62,0.82)',
                border: '3px solid rgba(245,166,35,0.8)',
                backdropFilter: 'blur(8px)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                textAlign: 'center', padding: '20px',
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: '50%',
                  background: '#f5a623',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '1.3rem', color: '#0d1b3e',
                  marginBottom: 8, fontFamily: 'Montserrat, sans-serif',
                }}>B</div>
                <div style={{
                  color: '#fff', fontWeight: 800,
                  fontSize: '0.66rem', lineHeight: 1.5,
                  letterSpacing: '0.5px', fontFamily: 'Montserrat, sans-serif',
                }}>
                  BROLICHI CREATION<br />ENTERPRISE LIMITED
                </div>
                <div style={{
                  color: '#f5a623', fontWeight: 700,
                  fontSize: '0.55rem', marginTop: 6,
                  letterSpacing: '0.8px', lineHeight: 1.5,
                  fontFamily: 'Montserrat, sans-serif',
                }}>
                  BROADWAY OF<br />LIFE CHANGING IDEAS
                </div>
                {/* Services list inside circle */}
                <div style={{ marginTop: 8, width: '100%' }}>
                  {['Building Materials', 'Transport Services', 'Motor Vehicles', 'Customs Clearing', 'Financial Services'].map((s, i) => (
                    <div key={i} style={{
                      color: 'rgba(255,255,255,0.75)',
                      fontSize: '0.52rem', lineHeight: 1.6,
                      fontFamily: 'Montserrat, sans-serif',
                    }}>· {s}</div>
                  ))}
                </div>
              </div>

              {/* Bottom text */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px' }}>
                <h3 style={{
                  color: '#fff', fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 900, fontSize: '1.6rem',
                  marginBottom: '8px', lineHeight: 1.2,
                }}>
                  Premium Building Materials
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Witness the sourcing and handling of our top-tier construction materials delivered across Zambia.
                </p>
              </div>
            </div>

            {/* ── Card 2: Logistics ── */}
            <div style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              height: '520px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}>
              <img
                src="https://brolichi.com/static/media/materials1.289d0c8a4b60c6eadc76.webp"
                alt="Efficient Logistics"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />

              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)',
              }} />

              {/* Top badge */}
              <div style={{
                position: 'absolute', top: 24, right: 24,
                background: 'rgba(245,166,35,0.93)',
                borderRadius: '10px', padding: '10px 18px',
                backdropFilter: 'blur(6px)',
              }}>
                <div style={{
                  color: '#0d1b3e', fontWeight: 800,
                  fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif',
                }}>
                  Brolichi Creation Enterprise Limited
                </div>
                <div style={{
                  color: '#0d1b3e', fontSize: '0.6rem',
                  fontWeight: 600, letterSpacing: '1px', marginTop: 2,
                  fontFamily: 'Montserrat, sans-serif',
                }}>
                  BROADWAY OF LIFE CHANGING IDEAS
                </div>
              </div>

              {/* Bullet points */}
              <div style={{ position: 'absolute', top: '36%', left: 28 }}>
                {[
                  'Local and long distance delivery',
                  'Safe handling of all cargo',
                  'On-time project site delivery',
                  'Nationwide coverage across Zambia',
                ].map((pt, i) => (
                  <div key={i} style={{
                    color: '#fff', fontSize: '0.88rem', fontWeight: 600,
                    marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10,
                    fontFamily: 'Montserrat, sans-serif',
                    textShadow: '0 1px 4px rgba(0,0,0,0.7)',
                  }}>
                    <span style={{ color: '#f5a623', fontSize: '1.1rem', flexShrink: 0 }}>•</span>
                    {pt}
                  </div>
                ))}
              </div>

              {/* Bottom text */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px' }}>
                <h3 style={{
                  color: '#fff', fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 900, fontSize: '1.6rem',
                  marginBottom: '8px', lineHeight: 1.2,
                }}>
                  Efficient Logistics &amp; Transport
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Explore our reliable delivery mechanisms ensuring timely local and long distance delivery across Zambia.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;
