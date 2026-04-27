import React from 'react';
import "../styles/WhyChooseUs.css";

const reasons = [
  {
    number: '01',
    title: 'Consistent Quality',
    desc: 'Every product we supply meets high standards — no compromises, every time.',
  },
  {
    number: '02',
    title: 'Fair Pricing',
    desc: 'Competitive pricing that keeps your project budget on track without sacrificing quality.',
  },
  {
    number: '03',
    title: 'Fast Sourcing',
    desc: 'Quick turnaround on orders — we keep a ready supply so your project never stalls.',
  },
  {
    number: '04',
    title: 'Clear Communication',
    desc: 'From order to delivery, we keep you informed every step of the way.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose">
      <div className="container">
        <div className="why-choose__inner">

          {/* Left Side */}
          <div className="why-choose__left">
            <span className="section-label">WHY CHOOSE US</span>

            <h2 className="section-title">
              Built on Trust &amp; Excellence
            </h2>
          </div>

          {/* Right Side */}
          <div className="why-choose__right">
            <div className="why-items">
              {reasons.map((item) => (
                <div key={item.number} className="why-item">
                  <div className="why-item__number">
                    {item.number}
                  </div>

                  <h4 className="why-item__title">
                    {item.title}
                  </h4>

                  <p className="why-item__desc">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;