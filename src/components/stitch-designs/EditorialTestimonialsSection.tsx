import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function EditorialTestimonialsSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"local-roads"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"}>
          <div>
            <span className={"font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3"}>03 / Local Driving</span>
            <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface leading-tight"}>What Boston roads put your car through.</h2>
          </div>
          <p className={"font-body text-sm text-on-surface-variant max-w-sm"}>New England weather and city streets create different maintenance considerations through the year.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-8"}>
          <article className={"bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-tertiary mb-6"} aria-hidden="true">ac_unit</span>
              <h3 className={"font-headline text-lg font-bold text-on-surface mb-3"}>Winter road salt</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-8"}>Ask about brake and underbody checks for wear or corrosion after a season on salted roads.</p>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Seasonal check</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>{c.localDriving}</p>
            </div>
          </article>
          <article className={"bg-surface-container-low p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-tertiary mb-6"} aria-hidden="true">tire_repair</span>
              <h3 className={"font-headline text-lg font-bold text-on-surface mb-3"}>Pothole season</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-8"}>A hard impact can affect tires, wheels, steering, or alignment. Have new noises or pulling checked.</p>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Tires &amp; suspension</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>After a rough-road impact</p>
            </div>
          </article>
          <article className={"bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <span className={"material-symbols-outlined text-tertiary mb-6"} aria-hidden="true">traffic</span>
              <h3 className={"font-headline text-lg font-bold text-on-surface mb-3"}>City stop-and-go</h3>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-8"}>Short trips and dense traffic can change maintenance needs. Follow the service schedule for your exact model.</p>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Everyday driving</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>{c.areaAdj} commutes</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
