import Features2 from "@/components/layout/Features2";
import Features from "@/components/layout/Features";
import Feedback from "@/components/layout/Feedback";
import Feedback2 from "@/components/layout/Feedback2";
import Hero2 from "@/components/layout/Hero2";
import Navbar from "@/components/sections/Navbar";
import FAQ from "@/components/layout/FAQ";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/layout/Hero";

export default function Page() {
  return (
    <div className="">
      <Navbar />
      <hr className="bg-black h-1" />
      <Hero />
      <hr className="bg-black h-1" />
      <Hero2 highlight />
      <hr className="bg-black h-1" />
      <Features />
      <hr className="bg-black h-1" />
      <Features2 />
      <hr className="bg-black h-1" />
      <Feedback />
      <hr className="bg-black h-1" />
      <Feedback2 />
      <hr className="bg-black h-1" />
      <FAQ />
      <hr className="bg-black h-1" />
      <Footer />
    </div>
  );
}
