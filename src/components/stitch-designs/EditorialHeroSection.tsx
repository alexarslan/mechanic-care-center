import Image from "next/image";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";

export default function EditorialHeroSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className="relative w-full overflow-hidden bg-surface">
      <div className={"max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"}>
          <div className={"lg:col-span-6 flex flex-col items-start"}>
            <div className={"inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container-low mb-8"}> <span className={"w-2 h-2 rounded-full bg-tertiary"}></span> <span className={"font-label text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold"}>{c.areaLabel} · German Marques</span> </div>
            <h1 className={"font-headline text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-on-surface leading-[1.08] mb-6"}>German Auto Care, Made for Boston Roads.</h1>
            <p className={"font-body text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl mb-10"}>{c.heroSub}</p>
            <div className={"flex flex-wrap items-center gap-5"}> <a className={"inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-medium shadow-md hover:opacity-95 transition-all"} href={"#contact-quote"}> <span>Get a Quote</span> <span className={"material-symbols-outlined text-[18px]"}>arrow_forward</span> </a> <a className={"inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-high text-primary font-body text-sm font-medium hover:bg-surface-container-highest transition-colors"} href={"#services"}> <span>Explore Services</span> </a> </div>
          </div>
          <div className={"lg:col-span-6 relative"}>
            <div className={"relative rounded-xl overflow-hidden shadow-xl bg-surface-container-low aspect-[4/3]"}>
              <Image className={"w-full h-full object-cover"} alt={"Studio photograph of a silver Porsche 911 GT3 in a minimalist, brightly lit architectural garage with smooth concrete floors and soft diffused overhead lighting, highlighting the aerodynamic rear wing, forged center-lock wheels, and carbon-ceramic brake calipers, ultra-sharp editorial automotive photography in neutral cool tones."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuBdT31n8nszD9EBl8epsHk_S7l8rQAG7urOP6Bil7n4wGah29X_LOt18UAMXWQm114_6Id3IOMO_tJTfRwhZ5QB9dbrC1IelHDtcvCE_fL8PWsGOjNPH_tkSlJDvpArNGMU3v69naVqiXUyW2bdO-Zu9a9vV89ikY3-74B9RN7xm6yM12MuQ8c7WSvgKz_ElUp-MTgCpnHGQbpA0yCKawI_cwrGLC4tw_bUMhqC51hD"} width={1600} height={1000} unoptimized loading="eager" />
              <div className={"absolute bottom-5 left-5 right-5 sm:right-auto bg-surface/90 backdrop-blur-md px-5 py-3.5 rounded-lg shadow-sm flex items-center gap-4"}>
                <div className={"w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0"}> <span className={"material-symbols-outlined text-[20px]"}>verified</span> </div>
                <div>
                  <p className={"font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold"}>New England Seasons</p>
                  <p className={"font-headline text-sm font-semibold text-on-surface"}>Salt, potholes &amp; cold starts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
