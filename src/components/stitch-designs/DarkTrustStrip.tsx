export default function DarkTrustStrip() {
  return (
<section className={"w-full bg-surface-container-low py-space-lg shadow-sm"}>
      <div className={"max-w-[1440px] mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row flex-wrap items-start md:items-center justify-between gap-space-lg"}>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>4.9★ Google Rating</span> <span className={"font-body-md text-body-md text-secondary"}>420+ Verified Enthusiast Reviews</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>verified</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>Marque Specialists</span> <span className={"font-body-md text-body-md text-secondary"}>Porsche, BMW M, AMG &amp; Audi Sport</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>engineering</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>15+ Years Experience</span> <span className={"font-body-md text-body-md text-secondary"}>Factory-Trained Master Technicians</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>shield</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>2-Year / 24k-Mile Warranty</span> <span className={"font-body-md text-body-md text-secondary"}>OEM Parts &amp; Labor Guarantee</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
