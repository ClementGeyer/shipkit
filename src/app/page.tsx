import Features from "@/app/modules/Features";
import Features2 from "@/app/modules/Features2";
import Feedback from "@/app/modules/Feedback";
import Feedback2 from "@/app/modules/Feedback2";
import Hero from "@/app/modules/Hero";
import Navbar from "@/app/modules/Navbar";
import FAQ from "@/app/modules/FAQ";
import Footer from "@/app/modules/Footer";
import Hero2 from "@/app/modules/Hero2";

export default function Page() {
  return (
    <div className="">
      <Navbar />
      <hr className="bg-black h-1" />
      <Hero />
      <hr className="bg-black h-1" />
      <Hero2 />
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
