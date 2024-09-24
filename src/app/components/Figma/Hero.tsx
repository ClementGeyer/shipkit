import React from 'react';
import Button from '../Button';

{/* TODO: Hero styling */}
const Hero = () => {
  return (
    <section className='p-20 text-center'>
      <h1 className='text-3xl'>Your NextJS Application</h1>
      <p>Your SaaS Description</p>
      <p>Featured on ProductHunt</p>
      <div className="flex justify-center gap-4">
        <Button label="Purchase" href="/buy" />
        <Button label="Try demo" href="/demo" />
      </div>
      <div>
        {/* TODO: Add an image or embed a video */}
      </div>
    </section>
  );
};

export default Hero;