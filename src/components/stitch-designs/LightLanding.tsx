import LightHeroSection from "./LightHeroSection";
import LightTrustStrip from "./LightTrustStrip";
import LightServicesSection from "./LightServicesSection";
import LightWhySection from "./LightWhySection";
import LightTestimonialsSection from "./LightTestimonialsSection";
import LightContactSection from "./LightContactSection";
import LightFooter from "./LightFooter";

export default function LightLanding() {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <LightHeroSection />
          <LightTrustStrip />
          <LightServicesSection />
          <LightWhySection />
          <LightTestimonialsSection />
          <LightContactSection />
        </div>
      </main>
      <LightFooter />
    </>
  );
}
