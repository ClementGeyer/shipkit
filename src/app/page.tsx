import Features from "@/components/Features";
import Feedback from "@/components/Feedback";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="text-[0.65rem] md:text-base">
      <Navbar />
      <Hero />
      <Features />
      <Feedback />
      <FAQ />
      <Footer />
    </div>
  );
}
