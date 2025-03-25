import Features from './components/PS1/Features';
import Feedback from './components/PS1/Feedback';
import Hero from './components/PS1/Hero';
import Navbar from './components/PS1/Navbar';

export default function Page() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Feedback />
    </div>
  );
}