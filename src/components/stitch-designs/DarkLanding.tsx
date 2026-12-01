import { defaultShop, type ShopConfig } from "@/lib/site";
import DarkHeroSection from "./DarkHeroSection";
import DarkTrustStrip from "./DarkTrustStrip";
import DarkServicesSection from "./DarkServicesSection";
import DarkWhySection from "./DarkWhySection";
import DarkTestimonialsSection from "./DarkTestimonialsSection";
import DarkContactSection from "./DarkContactSection";
import DarkFooter from "./DarkFooter";

export default function DarkLanding({ shop = defaultShop }: { shop?: ShopConfig }) {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <DarkHeroSection shop={shop} />
          <DarkTrustStrip />
          <DarkServicesSection shop={shop} />
          <DarkWhySection shop={shop} />
          <DarkTestimonialsSection shop={shop} />
          <DarkContactSection shop={shop} />
        </div>
      </main>
      <DarkFooter shop={shop} />
    </>
  );
}
