import React from 'react';
import Header from '../components/Figma/Header';
import PricingCards from '../components/Figma/PricingCards';
import Footer from '../components/Figma/Footer';

const Pricing = () => {
  return (
    <div className="bg-secondary h-fit">
      <Header />
      <PricingCards />
      <Footer />
    </div>
  );
};

export default Pricing;