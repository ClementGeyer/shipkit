import React from 'react';
import Image from 'next/image';
// import facebook from '@/../public/facebook.png'
// import linkedin from '@/../public/linkedin.png'
// import youtube from '@/../public/youtube.png'
// import twitter from '@/../public/twitter.png'

{/* TODO: Footer styling */}
const Footer = () => {
  return (
    <footer className='bg-primary-content'>
      <div className="flex flex-row justify-around items-center p-5">
        <div className="flex flex-col items-center w-1/3">
          <p className="mb-5">Subscribe to newsletter</p>
          <label className="input input-bordered flex items-center gap-2 pr-0 rounded-lg w-1/2">
            <input type="text" className="grow" placeholder="Enter your e-mail" />
            <span className="btn btn-info rounded-l-none rounded-r-lg">Send</span>
          </label>
        </div>

        <div className='flex justify-around items-center w-1/3'>
          {/* TODO: Ajouter logo */}
          <div className='flex flex-col w-32 text-center'>
            <a href="#">About</a>
            <a href="#">FAQ</a>
            <a href="#">Pricing</a>
          </div>
          <div className='flex flex-col w-32 text-center'>
            <a href="#">Resources</a>
            <a href="#">Documentation</a>
          </div>
          <div className='flex flex-col w-32 text-center'>
            <a href="#">Legal</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy</a>
          </div>
          {/* TODO: Ajouter réseaux sociaux */}
        </div>

        <div className='flex flex-col items-center w-1/3'>
          <p className='mb-5'>Social links</p>
          {/* <div className='flex flex-row'>
            <Image src={facebook} alt="facebook" className='w-8 h-8' />
            <Image src={linkedin} alt="linkedin" className='w-8 h-8' />
            <Image src={youtube} alt="youtube" className='w-8 h-8' />
            <Image src={twitter} alt="twitter" className='w-8 h-8' />
          </div> */}
        </div>
      </div>
      <p className='text-center'>&copy; 2024 Your Company. All rights reserved.</p>
    </footer>
  );
};

export default Footer;