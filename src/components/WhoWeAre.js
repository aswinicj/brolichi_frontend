import React from 'react';
import { Link } from 'react-router-dom';

const WhoWeAre = () => {
  const images = [
    { src: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&q=80', alt: 'Shipping logistics' },
    { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', alt: 'Construction materials' },
    { src: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=80', alt: 'Container shipping' },
    { src: 'https://brolichi.com/static/media/img4.1e289bb5d5ff1bd53ca9.webp', alt: 'Import export' },
  ];

  return (
    <section className="whoweare">
      <div className="container">
        <div className="whoweare__inner">
          {/* Content */}
          <div className="whoweare__content">
            <span className="section-label">WHO WE ARE</span>
            <h2 className="section-title">Your Trusted Building<br />Materials Partner</h2>
            <p className="section-subtitle" style={{ marginBottom: 16 }}>
              We provide a wide range of high-quality construction materials for
              residential, commercial, and industrial projects. Our materials are
              sourced from trusted manufacturers to ensure durability, reliability,
              and consistent supply.
            </p>
            <p className="section-subtitle" style={{ marginBottom: 32 }}>
              We provide a wide range of high-quality construction materials for
              residential, commercial, and industrial projects.
            </p>
            <Link to="/about" className="btn-dark">
              Learn more about us <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          {/* Images Grid */}
          <div className="whoweare__images">
            {images.map((img, i) => (
              <div key={i} className="whoweare__img">
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;