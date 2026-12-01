export default function DarkHeroSection() {
  return (
<section className="relative w-full min-h-[680px] lg:min-h-[780px] flex items-end overflow-hidden bg-surface-container-lowest">
      <div className={"absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-1000"} data-alt={"Dramatic low-angle studio photograph of a matte dark grey Porsche 911 GT3 parked inside a minimalist, climate-controlled German motorsport garage. Architectural concrete walls, subtle overhead linear LED light strips casting crisp reflections across the carbon fiber hood and aerodynamic rear wing. Deep obsidian shadows, racing red brake calipers glowing subtly behind forged satin-black wheels, ultra-sharp editorial automotive photography."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAbXkzhlM1Gr4pmAfYuOs3dlyuH9o8hpgAb_RxuVHk1vZ91dIAKEalxss4MrHM5qkr6-Vs217mnM1bcCFEJAzceNxU05ViP03lJqeqtk2okf4MNSRD4BdqihXvlFbnw5h2YrVZ9nNVtD2h94Ec3orLwzQqwSW4LSugHdP_-XT_RgNmNU09JvAjEc60jfbFwQ1gi118XheFxYQjpKvE9IVZnP0PFH--8xClMfFcJKtJx')"}}></div>
      <div className={"absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/20"}></div>
      <div className={"absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/40 to-transparent"}></div>
      <div className={"relative z-10 w-full max-w-[1440px] mx-auto px-margin pt-32 pb-space-xl lg:pb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-space-xl"}>
        <div className={"flex flex-col max-w-2xl gap-space-lg"}>
          <div className={"inline-flex items-center gap-space-sm self-start px-3 py-1.5 rounded-full bg-surface-container/90 backdrop-blur-md shadow-sm"}> <span className={"w-2 h-2 rounded-full bg-primary-container animate-pulse"}></span> <span className={"font-label-sm text-label-sm uppercase text-on-surface tracking-widest"}>Kraftwerk Motorsport • Bay Available</span> </div>
          <h1 className={"font-display-lg text-display-lg text-on-surface"}>Precision German Engineering. Perfected.</h1>
          <p className={"font-body-lg text-body-lg text-secondary max-w-xl"}>Factory-level diagnostics, bespoke track preparation, and master-certified mechanical care for Porsche, BMW M, Mercedes-AMG, and Audi Sport.</p>
          <div className={"flex flex-wrap items-center gap-space-md pt-space-xs"}> <a className={"inline-flex items-center gap-space-sm px-6 py-3.5 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-lg text-label-lg transition-all shadow-lg"} href={"#contact-quote"}> <span>Get a Quote</span> <span className={"material-symbols-outlined text-[18px]"}>arrow_forward</span> </a> <a className={"inline-flex items-center gap-space-sm px-6 py-3.5 rounded-xl bg-surface-container/90 backdrop-blur-md text-on-surface hover:bg-surface-container-high font-label-lg text-label-lg transition-all"} href={"#services"}> <span>Explore Services</span> </a> </div>
        </div>
        <div className={"hidden lg:flex flex-col gap-space-sm p-space-lg rounded-xl bg-surface-container/85 backdrop-blur-xl shadow-xl w-72 shrink-0"}>
          <div className={"flex items-center justify-between"}> <span className={"font-label-sm text-label-sm uppercase text-secondary"}>Workshop Status</span> <span className={"material-symbols-outlined text-primary text-[18px]"}>speed</span> </div>
          <div className={"flex items-baseline gap-space-xs"}> <span className={"font-headline-md text-headline-md text-on-surface"}>0.01mm</span> <span className={"font-label-sm text-label-sm text-secondary uppercase"}>Tolerance Spec</span> </div>
          <div className={"w-full h-1.5 rounded-full bg-surface-container-lowest overflow-hidden"}>
            <div className={"w-4/5 h-full bg-primary-container rounded-full"}></div>
          </div>
          <span className={"font-body-md text-body-md text-on-surface-variant"}>PIWIS III &amp; ISTA/D Live Telemetry</span>
        </div>
      </div>
    </section>
  );
}
