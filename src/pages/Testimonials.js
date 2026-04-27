import React from 'react';
import TestimonialsSection from '../components/TestimonialsSection.js';

const Testimonials = () => {
  return (
    <main className="page-wrapper">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <span className="section-label">CLIENT STORIES</span>
          <h1 className="page-hero__title">What Our Clients Say</h1>
          <p className="page-hero__desc">
            Real feedback from real clients. Here's what people say about working with Brolichi.
          </p>
        </div>
      </div>

      {/* All Testimonials */}
      <TestimonialsSection showAll={true} />
    </main>
  );
};

export default Testimonials;