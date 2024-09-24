// components/Features.tsx
import React from 'react';
import FeatureCard from './FeatureCard';

{/* TODO: Features styling */}
const Features = () => {
  return (
    <section className="flex justify-center gap-20 text-center py-10">
      <FeatureCard
        title="Feature 1"
        description="Lorem ipsum dolor sit amet..."
        iconUrl="/feature1.png"
      />
      <FeatureCard
        title="Feature 2"
        description="Lorem ipsum dolor sit amet..."
        iconUrl="/feature2.png"
      />
      <FeatureCard
        title="Feature 3"
        description="Lorem ipsum dolor sit amet..."
        iconUrl="/feature3.png"
      />
    </section>
  );
};

export default Features;