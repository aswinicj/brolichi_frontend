import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [products, setProducts] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears((prev) => {
        if (prev < 3) return prev + 1;
        return prev;
      });

      setProjects((prev) => {
        if (prev < 500) return prev + 10;
        return prev;
      });

      setProducts((prev) => {
        if (prev < 5000) return prev + 100;
        return prev;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero__bg"></div>
      <div className="hero__overlay"></div>

      <div className="hero__content">

        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          Driving Trade Forward
        </div>

        {/* Title */}
        <h1 className="hero__title">
          Your Trusted Partner in<br />
          <span>Logistics &amp; Supply</span>
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle">
          General Supply of Building Materials, Transport Services, Motor
          Vehicle Importation, and Customs Clearing &amp; Forwarding.
        </p>

        {/* CTA */}
        <div className="hero__actions">
    <button
  onClick={() => navigate('/contact')}
  className="btn-primary"
  style={{ border: 'none', cursor: 'pointer' }}
>
  Request a Quotation <i className="fas fa-arrow-right"></i>
</button>
          <Link to="/services" className="btn-secondary">
            What We Offer <i className="fas fa-arrow-right"></i>
          </Link>
        </div>

        {/* Portal */}
        <div className="hero__portals">
          <button onClick={() => navigate('/contact')}>Staff Login</button>
          <span>|</span>
          <button onClick={() => navigate('/contact')}>Smatbid Login</button>
          <span>|</span>
          <button onClick={() => navigate('/contact')}>Investor Login</button>
        </div>

        {/* ✅ Animated Stats */}
        <div className="hero__stats" style={{ marginTop: 48 }}>
          <div className="hero__stat">
            <div className="hero__stat-number">{years}+</div>
            <div className="hero__stat-label">Years in Business</div>
          </div>

          <div className="hero__stat">
            <div className="hero__stat-number">{projects}+</div>
            <div className="hero__stat-label">Projects Supplied</div>
          </div>

          <div className="hero__stat">
            <div className="hero__stat-number">{products}+</div>
            <div className="hero__stat-label">Products Available</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;