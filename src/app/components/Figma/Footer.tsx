import React from 'react';

{/* TODO: Footer styling */}
const Footer = () => {
  return (
    <footer>
      <div className="flex flex-row justify-between items-center p-5">
        <div className='flex flex-col justify-center text-center'>
          {/* TODO: Ajouter logo */}
          <a href="#">About</a>
          <a href="#">Resources</a>
          <a href="#">Blog</a>
          <a href="#">Legal</a>
          {/* TODO: Ajouter réseaux sociaux */}
        </div>
        <div className="newsletter">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
        <div className="footer-social">
          <a href="#">•</a>
          <a href="#">•</a>
          <a href="#">•</a>
        </div>
      </div>
      <p>&copy; 2024 Your Company. All rights reserved.</p>
    </footer>
  );
};

export default Footer;