import Features from "@/components/Features";
import Feedback from "@/components/Feedback";
import Feedback2 from "@/components/Feedback2";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero2 from "@/components/Hero2";

export default function Page() {
  return (
    <div className="text-[0.65rem] md:text-base">
      <Navbar />
      <hr className="bg-black h-1" />
      <Hero />
      <hr className="bg-black h-1" />
      <Hero2 />
      <hr className="bg-black h-1" />
      <Features />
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
