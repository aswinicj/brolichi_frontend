import React from 'react';
import { Link } from 'react-router-dom';

export const testimonials = [
  {
    name: 'Mr. Teddy Ngonga',
    role: 'HEADTEACHER',
    location: 'Shukwe',
    category: 'School Projects',
    text: 'Thank you Brolichi, you\'re massively contributing to the success of our Zeep project. We\'re looking forward to engaging you throughout the entire process. You\'re always available for us.',
    rating: 5,
    initial: 'T',
  },
  {
    name: 'Mr. Dio Kapandula',
    role: 'SCHOOL ACCOUNTANT / PROCUREMENT OFFICER',
    location: 'Shukwe',
    category: 'School Projects',
    text: 'Without Brolichi, we would never have reached where we are with our school projects. We will continue working with you and hope that even after completion, you\'ll keep supporting us with future supply needs.',
    rating: 5,
    initial: 'D',
  },
  {
    name: 'Mrs. Roydah Kalundu',
    role: 'HEAD MISTRESS',
    location: 'Kashiwila',
    category: 'School Projects',
    text: 'Good morning, son... thank you so much. We received all the items. We are truly grateful for how well we worked together and look forward to more opportunities ahead. Be blessed abundantly 🙌',
    rating: 5,
    initial: 'R',
  },
  {
    name: 'Mr. Chiwaya',
    role: 'PROCUREMENT OFFICER',
    location: 'Sikufele',
    category: 'Procurement Solutions',
    text: 'You are the best supplier so far. Very well organized.',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Mr. Kufwola',
    role: 'PROCUREMENT OFFICER',
    location: 'Shukwe',
    category: 'Customized Solutions',
    text: 'Thank you for your understanding. Your customized supply solutions have helped us meet school construction demands without losses.',
    rating: 5,
    initial: 'K',
  },
  {
    name: 'Mr. Chingalika',
    role: 'HEADTEACHER',
    location: 'Chizela',
    category: 'School Projects',
    text: 'Thank you for your unwavering support. Even when we delayed, you still delivered without compromise. You truly made our work easier.',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Nathan Muleta',
    role: 'SALES ADMIN OFFICER',
    location: 'Dangote',
    category: 'Quality Supply',
    text: 'A good and effective supplier of building materials. Has capacity to deliver across the country.',
    rating: 5,
    initial: 'N',
  },
  {
    name: 'Christopher Chinoya',
    role: 'SENIOR BUILDING OFFICER',
    location: 'Kabompo District',
    category: 'School Projects',
    text: 'Well organized company. Their delivery timelines are consistent and the quality of materials is always up to standard.',
    rating: 5,
    initial: 'C',
  },
  {
    name: 'Alex Chawinga',
    role: 'BRANCH MANAGER',
    location: 'Access Bank Solwezi',
    category: 'Procurement Solutions',
    text: 'Best distributor in Northwestern Solwezi. Reliable, professional, and always ready to go the extra mile.',
    rating: 5,
    initial: 'A',
  },
  {
    name: 'Morrison Chisumpa',
    role: 'ZRA OFFICER',
    location: 'Solwezi',
    category: 'Quality Supply',
    text: 'The customer service was good. I would recommend doing business with them. Very transparent and easy to work with.',
    rating: 5,
    initial: 'M',
  },
  {
    name: 'Mr. Banda',
    role: 'SITE ENGINEER',
    location: 'Mwinilunga',
    category: 'Customized Solutions',
    text: 'Brolichi came through when no other supplier could. Their logistics team is exceptional and the materials were delivered right to the site.',
    rating: 5,
    initial: 'B',
  },
  {
    name: 'Mrs. Tembo',
    role: 'SCHOOL BURSAR',
    location: 'Zambezi',
    category: 'School Projects',
    text: 'We have worked with Brolichi on two projects now and each time they exceed expectations. Truly a company you can rely on.',
    rating: 5,
    initial: 'T',
  },
  {
    name: 'Mr. Mwale',
    role: 'DISTRICT EDUCATION OFFICER',
    location: 'Solwezi',
    category: 'School Projects',
    text: 'Brolichi has been a key partner in our school infrastructure development. Their professionalism and speed of delivery is unmatched in the region.',
    rating: 5,
    initial: 'M',
  },
  {
    name: 'Mrs. Nkonde',
    role: 'HEADTEACHER',
    location: 'Chavuma',
    category: 'School Projects',
    text: 'We are grateful for the quality of roofing materials and cement supplied. Everything arrived in perfect condition and on schedule.',
    rating: 5,
    initial: 'N',
  },
  {
    name: 'Mr. Sikaonga',
    role: 'CIVIL ENGINEER',
    location: 'Kasempa',
    category: 'Customized Solutions',
    text: 'Outstanding service. Brolichi understood our project requirements and delivered exactly what we needed, when we needed it.',
    rating: 5,
    initial: 'S',
  },
  {
    name: 'Mrs. Mulenga',
    role: 'PROCUREMENT OFFICER',
    location: 'Mushindamo',
    category: 'Procurement Solutions',
    text: 'Very impressed with Brolichi\'s responsiveness and reliability. They handled our bulk order with great efficiency and care.',
    rating: 5,
    initial: 'M',
  },
  {
    name: 'Mr. Phiri',
    role: 'CONSTRUCTION MANAGER',
    location: 'Ikelenge',
    category: 'Quality Supply',
    text: 'The materials were of top quality and competitively priced. I will definitely continue working with Brolichi for all future construction needs.',
    rating: 5,
    initial: 'P',
  },
  {
    name: 'Ms. Kabwe',
    role: 'SCHOOL COMMITTEE CHAIRPERSON',
    location: 'Kalumbila',
    category: 'School Projects',
    text: 'Brolichi delivered our school materials ahead of schedule. The community is happy and construction is moving smoothly thanks to their support.',
    rating: 5,
    initial: 'K',
  },
];

const categoryColors = {
  'School Projects':       { bg: '#fff7ed', border: '#f97316', text: '#ea580c' },
  'Procurement Solutions': { bg: '#fff7ed', border: '#f97316', text: '#ea580c' },
  'Customized Solutions':  { bg: '#fff7ed', border: '#f97316', text: '#ea580c' },
  'Quality Supply':        { bg: '#fff7ed', border: '#f97316', text: '#ea580c' },
};

const StarRating = ({ count }) => (
  <div style={{ display: 'flex', gap: '3px' }}>
    {Array.from({ length: count }).map((_, i) => (
      <i key={i} className="fas fa-star" style={{ color: '#f97316', fontSize: '0.9rem' }} />
    ))}
  </div>
);

const TestimonialCard = ({ t }) => {
  const cat = categoryColors[t.category] || categoryColors['School Projects'];
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: '16px',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{
          background: cat.bg,
          border: `1px solid ${cat.border}`,
          color: cat.text,
          borderRadius: '50px',
          padding: '4px 14px',
          fontSize: '0.78rem',
          fontWeight: 600,
        }}>
          {t.category}
        </span>
        <StarRating count={t.rating} />
      </div>

      <p style={{
        color: '#374151',
        fontSize: '0.95rem',
        lineHeight: 1.7,
        fontStyle: 'italic',
        flex: 1,
      }}>
        "{t.text}"
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '8px' }}>
        <div style={{
          width: 48, height: 48,
          borderRadius: '50%',
          background: '#1e3a8a',
          color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '1.1rem',
          flexShrink: 0,
        }}>
          {t.initial}
        </div>
        <div>
          <div style={{ fontWeight: 700, color: '#111827', fontSize: '0.95rem' }}>{t.name}</div>
          <div style={{ color: '#6b7280', fontSize: '0.75rem', letterSpacing: '0.3px', marginTop: '2px' }}>{t.role}</div>
          <div style={{ color: '#f97316', fontSize: '0.75rem', fontWeight: 500, marginTop: '1px' }}>{t.location}</div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = ({ showAll = false }) => {
  const displayed = showAll ? testimonials : testimonials.slice(0, 4);

  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: '56px' }}>
          <span style={{
            color: '#f97316',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            CLIENT STORIES
          </span>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: 900,
            color: '#0d1b3e',
            margin: '12px 0 20px',
            lineHeight: 1.1,
          }}>
            What Our Clients Say
          </h2>
          <p style={{
            color: '#374151',
            fontSize: '1.1rem',
            maxWidth: '520px',
            lineHeight: 1.6,
          }}>
            Real stories from real businesses that trust Brolichi to deliver.
          </p>
        </div>

        {/* Grid — 2 columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}>
          {displayed.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {/* Footer CTA */}
        {!showAll && (
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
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