import React from 'react';
import { useNavigate } from 'react-router-dom';

const PortalsSection = () => {
  const navigate = useNavigate();

  const portals = [
    { question: 'Worried about the bulk bidding process?', link: 'Click Here', path: '/contact' },
    { question: 'Are you one of our investors?', link: 'Click here to login', path: '/contact' },
    { question: 'Are you one of our staff members?', link: 'Click here to login', path: '/contact' },
  ];

  return (
    <section className="portals-section">
      <div className="container">
        <div className="portals-grid">
          {portals.map((p, i) => (
            <div key={i} className="portal-card">
              <p className="portal-card__question">{p.question}</p>
              <span
                className="portal-card__link"
                onClick={() => navigate(p.path)}
              >
                {p.link}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortalsSection;