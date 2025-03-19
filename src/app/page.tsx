import Hero from './components/PS1/Hero';
import Navbar from './components/PS1/Navbar';
import { Prociono } from 'next/font/google';

export default function Page() {
  return (
    <div>
      <Navbar />
      <Hero />
    </div>
  );
}