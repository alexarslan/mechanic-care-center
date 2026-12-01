import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function CenteredTestimonialsSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"local-roads"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>03 / {c.areaAdj} Driving</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight"}>Common local driving considerations</h2>
        </div>
        <div className={"bg-surface-container-high rounded-xl p-8 sm:p-12 lg:p-16 mb-8 text-center max-w-4xl mx-auto shadow-sm"}>
          <div className={"flex items-center justify-center gap-1 text-tertiary mb-6"}> <span className={"material-symbols-outlined text-xl"} aria-hidden="true">ac_unit</span> </div>
          <h3 className={"font-headline text-xl sm:text-2xl text-on-surface leading-relaxed mb-4"}>Winter road salt</h3>
          <p className={"font-body text-on-surface-variant leading-relaxed mb-8"}>Ask about checking brakes and underbody components for wear or corrosion after a salted-road season.</p>
          <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}>{c.localDriving} · Seasonal inspection</div>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col justify-between"}>
            <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>A hard pothole impact can affect tires, wheels, steering, or alignment. Have new noises or pulling checked.</p>
            <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}> <span className={"font-semibold text-on-surface"}>Pothole season</span> • Tires &amp; suspension </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col justify-between"}>
            <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Short trips and stop-and-go traffic can change maintenance needs. Follow the service schedule for your exact model.</p>
            <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}> <span className={"font-semibold text-on-surface"}>City driving</span> • Seasonal maintenance </div>
          </div>
        </div>
      </div>
    </section>
  );
}
