import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CoreServices.css'; 

const services = [
  {
    title: 'Building Materials Supply',
    desc: 'We provide a wide range of high-quality construction materials for residential, commercial, and industrial projects.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    title: 'Transport and Logistics Services',
    desc: 'We provide a wide range of high-quality construction materials for residential, commercial, and industrial projects.',
    img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80',
  },
  {
    title: 'Motor Vehicle Importation',
    desc: 'We provide a wide range of high-quality construction materials for residential, commercial, and industrial projects.',
    img: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80',
  },
  {
    title: 'Customs Clearing & Forwarding',
    desc: 'We provide a wide range of high-quality construction materials for residential, commercial, and industrial projects.',
    img: 'https://brolichi.com/static/media/s4.4a8f8b65ac3350722d15.webp',
  },
];

const CoreServices = () => {
  return (
    <section className="core-services">
      <div className="container">

        {/* Header */}
        <div className="core-services__header">
          <span className="section-label">WHO WE ARE</span>
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            We provide a wide range of high-quality construction materials for residential,
            commercial, and industrial projects.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="core-services__grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-card__img-wrap">
                <img src={s.img} alt={s.title} className="service-card__img" />
                <div className="service-card__icon-badge">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <Link to="/services" className="service-card__link">
                  Learn more →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="core-services__footer">
          <Link to="/services" className="btn btn-dark">View All Services</Link>
        </div>

      </div>
    </section>
  );
};

export default CoreServices;
