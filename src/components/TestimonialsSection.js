import React from 'react';
import { Link } from 'react-router-dom';

export const testimonials = [
  {
    name: 'Mr. Chiwaya',
    role: 'Procurement Officer – Sikufele',
    text: 'You are the best supplier so far. Very well organized.',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Mr. Teddy Ngonga',
    role: 'Headteacher – Shukwe',
    text: 'Thank you Brolichi, you\'re massively contributing to the success of our Zeep project. We\'re looking forward to engaging you throughout the entire process.',
    rating: 5,
    initial: 'T',
  },
  {
    name: 'Nathan Muleta',
    role: 'Sales Admin Officer – Dangote',
    text: 'A good and effective supplier of building materials. Has capacity to deliver across the country.',
    rating: 5,
    initial: 'N',
  },
  {
    name: 'Christopher Chinoya',
    role: 'Senior Building Officer – Kabompo District',
    text: 'Well organized company',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Alex Chawinga',
    role: 'Branch Manager – Access Bank Solwezi',
    text: 'Best distributor in Northwestern Solwezi',
    rating: 5,
    initial: 'A',
  },
  {
    name: 'Morrison Chisumpa',
    role: 'ZRA Officer – Solwezi',
    text: 'The customer service was good. I would recommend doing business with them.',
    rating: 5,
    initial: 'M',
  },
];

const StarRating = ({ count }) => (
  <div className="testimonial-card__stars">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="star"><i className="fas fa-star"></i></span>
    ))}
  </div>
);

const TestimonialCard = ({ t }) => (
  <div className="testimonial-card">
    <StarRating count={t.rating} />
    <p className="testimonial-card__text">"{t.text}"</p>
    <div className="testimonial-card__author">
      <div className="testimonial-card__avatar">{t.initial}</div>
      <div>
        <div className="testimonial-card__name">{t.name}</div>
        <div className="testimonial-card__role">{t.role}</div>
      </div>
    </div>
  </div>
);

const TestimonialsSection = ({ showAll = false }) => {
  const displayed = showAll ? testimonials : testimonials.slice(0, 4);

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <span className="section-label">CLIENT STORIES</span>
          <h2 className="section-title">What Our Clients say</h2>
        </div>

        <div className="testimonials-grid">
          {displayed.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {!showAll && (
          <div className="testimonials__footer">
            <Link to="/testimonials" className="btn-outline-dark">
              Read all Testimonials <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;