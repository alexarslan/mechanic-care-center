import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import BrandShowcase from "@/components/BrandShowcase";
import Why from "@/components/Why";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Promotions from "@/components/Promotions";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <BrandShowcase />
        <Why />
        <Process />
        <Testimonials />
        <Promotions />
        <FAQ />
        <Booking />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}