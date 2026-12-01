import { defaultShop, type ShopConfig } from "@/lib/site";
import EditorialHeroSection from "./EditorialHeroSection";
import EditorialTrustStrip from "./EditorialTrustStrip";
import EditorialServicesSection from "./EditorialServicesSection";
import EditorialWhySection from "./EditorialWhySection";
import EditorialTestimonialsSection from "./EditorialTestimonialsSection";
import EditorialContactSection from "./EditorialContactSection";
import EditorialFooter from "./EditorialFooter";

export default function EditorialLanding({ shop = defaultShop }: { shop?: ShopConfig }) {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <EditorialHeroSection shop={shop} />
          <EditorialTrustStrip />
          <EditorialServicesSection shop={shop} />
          <EditorialWhySection shop={shop} />
          <EditorialTestimonialsSection shop={shop} />
          <EditorialContactSection shop={shop} />
        </div>
      </main>
      <EditorialFooter shop={shop} />
    </>
  );
}
