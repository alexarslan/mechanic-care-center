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
import PresetSwitcher from "@/components/PresetSwitcher";
import { shops, type ShopConfig } from "@/lib/site";

export default function ShopLanding({ shop }: { shop: ShopConfig }) {
  return (
    <div
      style={{ "--primary": shop.colors.primary, "--accent": shop.colors.accent } as React.CSSProperties}
      data-shop={shop.id}
    >
      <Navbar shop={shop} />
      <main className="flex-1">
        <Hero shop={shop} />
        <Stats shop={shop} />
        <Services shop={shop} />
        <BrandShowcase shop={shop} />
        <Why shop={shop} />
        <Process />
        <Testimonials shop={shop} />
        <Promotions />
        <FAQ shop={shop} />
        <Booking shop={shop} />
      </main>
      <Footer shop={shop} />
      <MobileCTA />
      <PresetSwitcher shop={shop} shops={shops} />
    </div>
  );
}
