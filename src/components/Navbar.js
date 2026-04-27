import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About Us' },
    { to: '/testimonials', label: 'Testimonials' },
    { to: '/careers', label: 'Careers' },
  ];

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div style={{
            width: 52, height: 52, borderRadius: 10,
            background: 'linear-gradient(135deg, #1a2744 0%, #243459 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#f5a623', fontFamily: 'Montserrat, sans-serif',
            fontWeight: 900, fontSize: '1.4rem', flexShrink: 0
          }}>B</div>
          <div>
            <div className="navbar__logo-text">Brolichi</div>
            <div style={{ fontSize: '0.62rem', color: '#6b7280', letterSpacing: '0.5px', fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}>
              CREATION ENTERPRISE
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="navbar__links">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link${location.pathname === link.to ? ' active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact CTA */}
        <Link to="/contact" className="navbar__cta">Contact us</Link>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile${menuOpen ? ' open' : ''}`}>
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`navbar__mobile-link${location.pathname === link.to ? ' active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/contact" className="navbar__mobile-cta">Contact Us</Link>
      </div>
    </nav>
  );
};

export default Navbar;