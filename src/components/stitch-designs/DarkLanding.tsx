import DarkHeroSection from "./DarkHeroSection";
import DarkTrustStrip from "./DarkTrustStrip";
import DarkServicesSection from "./DarkServicesSection";
import DarkWhySection from "./DarkWhySection";
import DarkTestimonialsSection from "./DarkTestimonialsSection";
import DarkContactSection from "./DarkContactSection";
import DarkFooter from "./DarkFooter";

export default function DarkLanding() {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <DarkHeroSection />
          <DarkTrustStrip />
          <DarkServicesSection />
          <DarkWhySection />
          <DarkTestimonialsSection />
          <DarkContactSection />
        </div>
      </main>
      <DarkFooter />
    </>
  );
}
