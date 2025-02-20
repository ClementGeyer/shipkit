import React from 'react';
import Button from '../UI/Button';
import ProducthuntEmbed from '../UI/ProducthuntEmbed';

{/* TODO: Hero styling */}
const Hero = () => {
  return (
    <section className='p-20 text-center flex flex-col items-center'>
      <h1 className='text-[5rem]'>Your NextJS Application</h1>
      <p className='text-2xl'>Your SaaS Description</p>
      <ProducthuntEmbed />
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