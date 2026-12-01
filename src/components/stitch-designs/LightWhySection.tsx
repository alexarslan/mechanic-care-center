import Image from "next/image";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";

export default function LightWhySection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-space-xl"} id={"why"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col lg:flex-row items-center gap-space-xl"}>
          <div className={"w-full lg:w-6/12"}>
            <div className={"rounded-xl overflow-hidden shadow-lg bg-surface-container-lowest"}> <Image className={"w-full h-[380px] lg:h-[460px] object-cover"} alt={"Bright, clean modern German automotive workshop interior with a master technician in a tailored dark graphite uniform inspecting a Porsche flat-six engine on a hydraulic lift, soft alabaster lighting, spotless white epoxy floors, precision torque wrenches organized on a brushed steel cart, editorial architectural photography."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCTFrB8hn_9NyVDUCWi0PTQGx7YOCtWNfV7Z8hu8QQQ2fmMjC0RR3X63bFx2ruizaBiK5-yYEhgaII4pVsbnUvUuj_bMetIbfzn4ieKBfufCVZjPBsTItZCVg2J03QlbgfkNjn1ab1ky4KMhNYmIQnWIUMaDlnyy15gfNU2E-4EGyMAASnW3HsAF9QqpOdMJjhQboKtoV46Q5W9dqbCqe2gO0HGrMblgu5sWGNErQW1"} width={1600} height={1000} unoptimized /> </div>
          </div>
          <div className={"w-full lg:w-6/12 flex flex-col items-start"}>
            <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>02 / Local Perspective</p>
            <h2 className={"font-headline-lg text-headline-lg text-on-surface mb-space-md"}>{c.headline}</h2>
            <p className={"font-body-md text-body-md text-on-surface-variant mb-space-md"}>{c.city}-area vehicles see stop-and-go traffic, rough pavement, road salt, and sharp seasonal temperature changes.</p>
            <p className={"font-body-md text-body-md text-on-surface-variant mb-space-lg"}>A useful service plan starts with the exact vehicle and its history, then considers the conditions it faces—from cold starts in winter to pothole season in spring.</p>
            <div className={"grid grid-cols-2 gap-gutter w-full"}>
              <div className={"bg-surface-container-lowest rounded-xl p-space-md shadow-sm"}>
                <p className={"font-headline-md text-headline-md text-primary mb-space-xs"}>Winter</p>
                <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Road salt and corrosion checks</p>
              </div>
              <div className={"bg-surface-container-lowest rounded-xl p-space-md shadow-sm"}>
                <p className={"font-headline-md text-headline-md text-on-surface mb-space-xs"}>Spring</p>
                <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Tire, steering, and alignment checks</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
