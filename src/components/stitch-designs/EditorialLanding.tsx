import EditorialHeroSection from "./EditorialHeroSection";
import EditorialTrustStrip from "./EditorialTrustStrip";
import EditorialServicesSection from "./EditorialServicesSection";
import EditorialWhySection from "./EditorialWhySection";
import EditorialTestimonialsSection from "./EditorialTestimonialsSection";
import EditorialContactSection from "./EditorialContactSection";
import EditorialFooter from "./EditorialFooter";

export default function EditorialLanding() {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <EditorialHeroSection />
          <EditorialTrustStrip />
          <EditorialServicesSection />
          <EditorialWhySection />
          <EditorialTestimonialsSection />
          <EditorialContactSection />
        </div>
      </main>
      <EditorialFooter />
    </>
  );
}
