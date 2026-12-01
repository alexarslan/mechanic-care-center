import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function DarkTestimonialsSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full py-20 lg:py-28"} id={"local-roads"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col gap-space-xl"}>
        <div className={"flex flex-col gap-space-sm max-w-2xl"}>
          <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>03 / {c.areaAdj} Driving</span>
          <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>Local conditions worth planning for</h2>
        </div>
        <div className={"flex flex-col lg:flex-row gap-gutter"}>
          <div className={"flex-1 flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container shadow-md"}>
            <div className={"flex flex-col gap-space-md"}>
              <span className={"material-symbols-outlined text-primary"} aria-hidden="true">ac_unit</span>
              <h3 className={"font-title-md text-title-md text-on-surface"}>Winter road salt</h3>
              <p className={"font-body-lg text-body-lg text-secondary"}>Ask about checking brakes and underbody components for wear or corrosion after a salted-road season.</p>
            </div>
            <div className={"flex items-center justify-between pt-space-sm"}>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>Seasonal check</span> <span className={"font-label-sm text-label-sm uppercase text-secondary"}>{c.localDriving}</span> </div>
            </div>
          </div>
          <div className={"flex-1 flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container shadow-md"}>
            <div className={"flex flex-col gap-space-md"}>
              <span className={"material-symbols-outlined text-primary"} aria-hidden="true">tire_repair</span>
              <h3 className={"font-title-md text-title-md text-on-surface"}>Pothole season</h3>
              <p className={"font-body-lg text-body-lg text-secondary"}>A hard impact can affect tires, wheels, steering, or alignment. Have new noises or pulling checked.</p>
            </div>
            <div className={"flex items-center justify-between pt-space-sm"}>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>Tires &amp; suspension</span> <span className={"font-label-sm text-label-sm uppercase text-secondary"}>After a rough-road impact</span> </div>
            </div>
          </div>
          <div className={"flex-1 flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container shadow-md"}>
            <div className={"flex flex-col gap-space-md"}>
              <span className={"material-symbols-outlined text-primary"} aria-hidden="true">traffic</span>
              <h3 className={"font-title-md text-title-md text-on-surface"}>City stop-and-go</h3>
              <p className={"font-body-lg text-body-lg text-secondary"}>Short trips and dense traffic can change maintenance needs. Follow the schedule for your exact model.</p>
            </div>
            <div className={"flex items-center justify-between pt-space-sm"}>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>Everyday driving</span> <span className={"font-label-sm text-label-sm uppercase text-secondary"}>{c.areaAdj} commutes</span> </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
