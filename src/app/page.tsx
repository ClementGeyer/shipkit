import FeaturesMultiple from "@/components/layout/FeaturesMultiple";
import Features from "@/components/layout/Features";
import TestimonialsWall from "@/components/layout/TestimonialsWall";
import TestimonialsSlider from "@/components/layout/TestimonialsSlider";
import Hero2 from "@/components/layout/Hero2";
import Navbar from "@/components/sections/Navbar";
import FAQ from "@/components/layout/FAQ";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/layout/Hero";

export default function Page() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Hero2 highlight />
      <Features />
      <FeaturesMultiple />
      <TestimonialsWall />
      <TestimonialsSlider />
      <FAQ />
      <Footer />
    </div>
  );
}
