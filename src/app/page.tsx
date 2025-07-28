import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LandingPage from "@/components/sections/LandingPage";

export default function Page() {
  return (
    <div className="flex flex-col h-screen justify-between">
      <div>
        <Navbar />
        <LandingPage />
      </div>
      <Footer />
    </div>
  );
}
