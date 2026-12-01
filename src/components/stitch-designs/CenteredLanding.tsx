import { defaultShop, type ShopConfig } from "@/lib/site";
import CenteredHeroSection from "./CenteredHeroSection";
import CenteredTrustStrip from "./CenteredTrustStrip";
import CenteredServicesSection from "./CenteredServicesSection";
import CenteredWhySection from "./CenteredWhySection";
import CenteredTestimonialsSection from "./CenteredTestimonialsSection";
import CenteredContactSection from "./CenteredContactSection";
import CenteredFooter from "./CenteredFooter";

export default function CenteredLanding({ shop = defaultShop }: { shop?: ShopConfig }) {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <CenteredHeroSection shop={shop} />
          <CenteredTrustStrip />
          <CenteredServicesSection shop={shop} />
          <CenteredWhySection shop={shop} />
          <CenteredTestimonialsSection shop={shop} />
          <CenteredContactSection shop={shop} />
        </div>
      </main>
      <CenteredFooter shop={shop} />
    </>
  );
}
