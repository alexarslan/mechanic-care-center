import CenteredHeroSection from "./CenteredHeroSection";
import CenteredTrustStrip from "./CenteredTrustStrip";
import CenteredServicesSection from "./CenteredServicesSection";
import CenteredWhySection from "./CenteredWhySection";
import CenteredTestimonialsSection from "./CenteredTestimonialsSection";
import CenteredContactSection from "./CenteredContactSection";
import CenteredFooter from "./CenteredFooter";

export default function CenteredLanding() {
  return (
    <>
      <main className="w-full">
        <div className="flex w-full flex-col">
          <CenteredHeroSection />
          <CenteredTrustStrip />
          <CenteredServicesSection />
          <CenteredWhySection />
          <CenteredTestimonialsSection />
          <CenteredContactSection />
        </div>
      </main>
      <CenteredFooter />
    </>
  );
}
