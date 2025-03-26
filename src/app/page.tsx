import { ContentProvider } from "@/context/ContentContext";
import Features from "@/theme/PS1/Features";
import Feedback from "@/theme/PS1/Feedback";
import Hero from "@/theme/PS1/Hero";
import Navbar from "@/theme/PS1/Navbar";
import FAQ from "@/theme/PS1/FAQ";
import Footer from "@/theme/PS1/Footer";

export default function Page() {
  return (
    <ContentProvider>
      <Navbar />
      <Hero />
      <Features />
      <Feedback />
      <FAQ />
      <Footer />
    </ContentProvider>
  );
}
