import Button from './components/UI/Button';
import CheckoutButton from './components/CheckoutButton';
import Header from './components/Figma/Header';
import Hero from './components/Figma/Hero';
import Features from './components/Figma/Features';
import FAQ from './components/Figma/FAQ';
import Footer from './components/Figma/Footer';

export default function Page() {
  return (
    <div>
      <Hero />
      <Features />
      <FAQ />
    </div>
  );
}