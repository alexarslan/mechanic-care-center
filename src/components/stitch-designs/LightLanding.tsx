import { defaultShop, type ShopConfig } from "@/lib/site";
import LightHeroSection from "./LightHeroSection";
import LightTrustStrip from "./LightTrustStrip";
import LightServicesSection from "./LightServicesSection";
import LightWhySection from "./LightWhySection";
import LightTestimonialsSection from "./LightTestimonialsSection";
import LightContactSection from "./LightContactSection";
import LightFooter from "./LightFooter";

export default function LightLanding({ shop = defaultShop }: { shop?: ShopConfig }) {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <LightHeroSection shop={shop} />
          <LightTrustStrip />
          <LightServicesSection shop={shop} />
          <LightWhySection shop={shop} />
          <LightTestimonialsSection shop={shop} />
          <LightContactSection shop={shop} />
        </div>
      </main>
      <LightFooter shop={shop} />
    </>
  );
}
