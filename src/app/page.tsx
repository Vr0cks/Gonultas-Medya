import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import Preloader from "@/components/Preloader"; 

export default function Home() {
  return (
    <main className="relative bg-black selection:bg-blue-500 selection:text-white overflow-x-hidden">
      
      <Preloader />
      
      <CursorGlow />

      <div className="fixed top-0 left-0 h-full w-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] h-[400px] w-[400px] rounded-full bg-purple-900/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] h-[600px] w-[600px] rounded-full bg-blue-900/10 blur-[150px] animate-pulse" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="py-10">
          <Marquee />
        </div>
        <Services />
        <Portfolio />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}