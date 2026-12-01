import Image from "next/image";

export default function LightHeroSection() {
  return (
<section className="relative w-full overflow-hidden bg-surface">
      <div className={"max-w-7xl mx-auto px-margin py-space-xl"}>
        <div className={"flex flex-col lg:flex-row items-center gap-space-xl"}>
          <div className={"w-full lg:w-5/12 flex flex-col items-start"}>
            <div className={"inline-flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-xs rounded-full mb-space-lg"}> <span className={"w-2 h-2 rounded-full bg-secondary"}></span> <span className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant"}>Stuttgart-Trained Specialists</span> </div>
            <h1 className={"font-display-lg text-display-lg text-on-surface mb-space-md"}>Precision German Engineering. Perfected.</h1>
            <p className={"font-body-lg text-body-lg text-on-surface-variant mb-space-lg"}>Factory-level diagnostics, motorsport-grade maintenance, and surgical mechanical care for Porsche, BMW M, Mercedes-AMG, and Audi Sport.</p>
            <div className={"flex flex-wrap items-center gap-space-md"}> <a className={"bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-lg text-label-lg px-space-lg py-space-md rounded-full shadow-sm transition-all"} href={"#contact-quote"}>Get a Quote</a> <a className={"bg-surface-container-low text-on-surface hover:bg-surface-container font-label-lg text-label-lg px-space-lg py-space-md rounded-full transition-colors"} href={"#services"}>Explore Services</a> </div>
          </div>
          <div className={"w-full lg:w-7/12 relative"}>
            <div className={"relative rounded-xl overflow-hidden shadow-xl bg-surface-container-lowest"}>
              <Image className={"w-full h-[420px] lg:h-[520px] object-cover"} alt={"Crisp architectural studio photograph of a silver Porsche 911 GT3 parked inside a sunlit, minimalist German automotive workshop with pure white alabaster concrete floors, soft natural daylight streaming through tall industrial windows, clean brushed aluminum tool cabinets in the background, ultra-sharp automotive photography, Apple-inspired minimalist aesthetic."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCW7FBo_eTCsC38-rrSwLWHEPbSc6eQ-1CD99dAMG1Bm7Je6-Bq4UyPXPSElyfB4MpnJBnkLuFOnZdUUJh_YVNvOkbRa9yyzSFAn9tNMmWw7ghYxyQ85fF51yFMfVT3DMsbrjTJV1CMhpToZKI_jIKimF3Rx8qoD-DNlEyOKiKBvA8FSUxPkLHiFkEhyO3FECDR_ualFZScru6wvVUc60fvcFP57EhBtQ3_Ex9OFOh-"} width={1600} height={1000} unoptimized />
              <div className={"absolute bottom-space-md left-space-md right-space-md bg-surface/90 backdrop-blur-xl rounded-xl p-space-md shadow-md flex flex-wrap items-center justify-between gap-space-md"}>
                <div className={"flex items-center gap-space-sm"}>
                  <span className={"material-symbols-outlined text-primary"}>verified</span>
                  <div>
                    <p className={"font-label-lg text-label-lg text-on-surface"}>OEM-Spec Calibration</p>
                    <p className={"font-body-sm text-body-sm text-on-surface-variant"}>PIWIS III &amp; ISTA Factory Telemetry</p>
                  </div>
                </div>
                <div className={"flex items-center gap-space-sm"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Next Available Bay:</span> <span className={"font-label-lg text-label-lg text-primary"}>Tomorrow, 8:00 AM</span> </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
