import Image from "next/image";

export default function CenteredWhySection() {
  return (
<section className={"w-full bg-surface-container-low py-24 lg:py-32"} id={"why"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-3xl mx-auto text-center mb-14"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>02 / The Atelier</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>Built for Collectors. Engineered Without Compromise.</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>Founded by former Stuttgart factory specialists, Kraftwerk Motorsport operates as a quiet, clinical sanctuary for Germany’s finest performance machines.</p>
        </div>
        <div className={"w-full mb-12"}> <Image className={"w-full h-72 sm:h-96 lg:h-[480px] object-cover rounded-xl shadow-md"} alt={"Wide architectural interior photograph of a spotless luxury German automotive workshop. A classic air-cooled Porsche 911 and a modern BMW M4 CSL sit on hydraulic scissor lifts. Polished light grey epoxy floors, organized brushed aluminum tool cabinets, natural daylight streaming through tall industrial windows, and warm editorial tones."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCYQ_ijZZwMQHWS2p3PZY2iN63PTiN7_1y6Nt6oBKT7qwQ5isS6idoT0WOi6eSSm7dJCwJeMpa_Ej9omIHYWZn-1aGo_gxjNv1nQYoVzw-jHeZGhQJmOic-hIPez64ULf2fhH4gahHtcpQyitpeN-yUcSHoyC8j0cS8aeH0_fv0rYg03hjssJMGIpnjBOH68lbLu9gZyRk7M1mFT4XY1EOLZi8Ru31KITi7tV3IhBb8"} width={1600} height={1000} unoptimized /> </div>
        <div className={"grid grid-cols-1 md:grid-cols-2 gap-8"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm flex items-start gap-5"}>
            <div className={"w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined"}>verified</span> </div>
            <div>
              <h3 className={"font-headline text-xl font-bold text-on-surface mb-2"}>100% OEM Parts</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed"}>We source exclusively genuine Porsche, BMW M, Mercedes-AMG, and Audi Sport components directly from Stuttgart and Munich, preserving factory warranties and collector provenance.</p>
            </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm flex items-start gap-5"}>
            <div className={"w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined"}>engineering</span> </div>
            <div>
              <h3 className={"font-headline text-xl font-bold text-on-surface mb-2"}>Direct Technician Consults</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed"}>No service advisors or middlemen. You speak directly with the master technician assigned to your chassis, complete with high-resolution borescope and telemetry reports.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
