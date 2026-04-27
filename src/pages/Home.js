import React from 'react';
import Hero from '../components/Hero';
import WhoWeAre from '../components/WhoWeAre';
import CoreServices from '../components/CoreServices';
import WhyChooseUs from '../components/WhyChooseUs';
import PortalsSection from '../components/PortalsSection';
import TestimonialsSection from '../components/TestimonialsSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <WhoWeAre />
      <CoreServices />
      <WhyChooseUs />
      <PortalsSection />
      <TestimonialsSection />
    </main>
  );
};

export default Home;