import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LandingPage from "@/components/sections/LandingPage";
import FeaturesMultiple from "@/components/layout/FeaturesMultiple";
import Hero from "@/components/layout/Hero";
import Hero2 from "@/components/layout/Hero2";
import Features from "@/components/layout/Features";
import FAQ from "@/components/layout/FAQ";
import TestimonialsSlider from "@/components/layout/TestimonialsSlider";
import TestimonialsWall from "@/components/layout/outdated/TestimonialsWall";
import Features3 from "@/components/layout/Features3";
import Pricing from "@/components/layout/Pricing";

export default function Page() {
  return (
    <div className="flex flex-col h-screen justify-between">
      <div>
        <Navbar />
        <LandingPage />
        <Hero />
        <Hero2 />
        <Features />
        <FeaturesMultiple />
        <FAQ />
        <TestimonialsSlider />
        <Features3 />
        <Pricing />
      </div>
      <Footer />
    </div>
  );
}
