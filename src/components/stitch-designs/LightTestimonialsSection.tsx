import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function LightTestimonialsSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface py-space-xl"} id={"local-roads"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl"}>
          <div>
            <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>03 / {c.areaAdj} Driving</p>
            <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>Local conditions to plan for</h2>
          </div>
          <p className={"font-body-sm text-body-sm text-on-surface-variant max-w-md"}>New England weather and city streets can affect maintenance needs throughout the year.</p>
        </div>
        <div className={"flex flex-col md:flex-row gap-gutter"}>
          <div className={"flex-1 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-secondary mb-space-md"} aria-hidden="true">ac_unit</span>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-sm"}>Winter road salt</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-space-lg"}>Ask about checking brake and underbody components for wear or corrosion after a salted-road season.</p>
            </div>
            <div className={"pt-space-md bg-surface-container-low rounded-lg px-space-md py-space-sm"}> <span className={"font-label-md text-label-md text-primary"}>Seasonal inspection</span> </div>
          </div>
          <div className={"flex-1 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-secondary mb-space-md"} aria-hidden="true">tire_repair</span>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-sm"}>Pothole season</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-space-lg"}>A hard impact can affect tires, wheels, steering, or alignment. Have new noises or pulling checked.</p>
            </div>
            <div className={"pt-space-md bg-surface-container-low rounded-lg px-space-md py-space-sm"}> <span className={"font-label-md text-label-md text-primary"}>Tires &amp; suspension</span> </div>
          </div>
          <div className={"flex-1 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-secondary mb-space-md"} aria-hidden="true">traffic</span>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-sm"}>City stop-and-go</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-space-lg"}>Short trips and dense traffic can change maintenance needs. Follow the schedule for your exact model.</p>
            </div>
            <div className={"pt-space-md bg-surface-container-low rounded-lg px-space-md py-space-sm"}> <span className={"font-label-md text-label-md text-primary"}>Everyday driving</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
