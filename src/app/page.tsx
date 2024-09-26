import Button from './components/UI/Button';
import CheckoutButton from './components/CheckoutButton';
import Header from './components/Figma/Header';
import Hero from './components/Figma/Hero';
import Features from './components/Figma/Features';
import FAQ from './components/Figma/FAQ';
import Footer from './components/Figma/Footer';

export default function Page() {

  const items = [
    {
      price: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID as string,
      quantity: 1,
    },
  ];

  return (
    <div className="homepage bg-secondary-content">
      <Header />
      <Hero />
      <Features />
      <FAQ />
      <Footer />
    </div>
    // <div className="text-center">
    //   <h1 className="text-xl font-bold">ShipKit</h1>
    //   {/* <CheckoutButton items={items} /> */}
    //   <Button label="test"/>
    // </div>
  );
}