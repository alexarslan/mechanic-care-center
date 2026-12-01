import Image from "next/image";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";

export default function CenteredWhySection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-24 lg:py-32"} id={"why"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-3xl mx-auto text-center mb-14"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>02 / Local Perspective</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>{c.headline}</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>From winter road salt to spring potholes, {c.areaAdj} conditions can shape what your vehicle needs. Start with its service history, schedule, and current symptoms.</p>
        </div>
        <div className={"w-full mb-12"}> <Image className={"w-full h-72 sm:h-96 lg:h-[480px] object-cover rounded-xl shadow-md"} alt={"Wide architectural interior photograph of a spotless luxury German automotive workshop. A classic air-cooled Porsche 911 and a modern BMW M4 CSL sit on hydraulic scissor lifts. Polished light grey epoxy floors, organized brushed aluminum tool cabinets, natural daylight streaming through tall industrial windows, and warm editorial tones."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCYQ_ijZZwMQHWS2p3PZY2iN63PTiN7_1y6Nt6oBKT7qwQ5isS6idoT0WOi6eSSm7dJCwJeMpa_Ej9omIHYWZn-1aGo_gxjNv1nQYoVzw-jHeZGhQJmOic-hIPez64ULf2fhH4gahHtcpQyitpeN-yUcSHoyC8j0cS8aeH0_fv0rYg03hjssJMGIpnjBOH68lbLu9gZyRk7M1mFT4XY1EOLZi8Ru31KITi7tV3IhBb8"} width={1600} height={1000} unoptimized /> </div>
        <div className={"grid grid-cols-1 md:grid-cols-2 gap-8"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm flex items-start gap-5"}>
            <div className={"w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined"}>verified</span> </div>
            <div>
              <h3 className={"font-headline text-xl font-bold text-on-surface mb-2"}>Winter road salt</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed"}>Ask about checking brakes and underbody components for wear or corrosion after a salted-road season.</p>
            </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm flex items-start gap-5"}>
            <div className={"w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined"}>engineering</span> </div>
            <div>
              <h3 className={"font-headline text-xl font-bold text-on-surface mb-2"}>Pothole season</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed"}>A hard impact can affect tires, wheels, steering, or alignment. Have new noises or pulling checked.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
