import React from 'react';
import Image from 'next/image';
import whiteTick from '../../../../public/white-tick.png'
import CheckoutButton from '../CheckoutButton';

const PricingCards = () => {
  const items = [
    {
      price: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID as string,
      quantity: 1,
    },
  ];

  return (
    <div className='p-20 text-center flex flex-col items-center'>
      <h1 className='text-3xl mb-5'>Pricing</h1>
      <div className="flex justify-center items-center gap-4">
        <div className='card bg-base-100 h-fit w-[40%]'>
            <div className='card-body'>
                <h2 className='card-title m-auto text-3xl'>Free</h2>
                <hr className='w-32 m-auto' />
                <ul className='text-sm m-5'>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                </ul>
                <hr className='w-32 m-auto' />
                <p className='text-3xl'>$0</p>
            </div>
        </div>

        <div className='card bg-primary h-fit w-[40%]'>
            <div className='card-body'>
                <h2 className='card-title m-auto text-3xl'>Premium</h2>
                <hr className='w-32 m-auto' />
                <ul className='text-sm m-5'>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li className='flex items-center m-2'><Image src={whiteTick} alt="facebook" className='w-4 h-4 mr-2' />Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                </ul>
                <hr className='w-32 m-auto' />
                <p className='text-3xl'>$99</p>
                <CheckoutButton items={items} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCards;