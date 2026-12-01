import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function DarkServicesSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full py-20 lg:py-28"} id={"services"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col gap-space-xl"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-space-md"}>
          <div className={"flex flex-col gap-space-sm max-w-2xl"}>
            <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>01 / Core Capabilities</span>
            <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>{c.headline}</h2>
          </div>
          <p className={"font-body-md text-body-md text-secondary max-w-md"}>Maintenance and repair shaped around your vehicle&apos;s needs and the road salt, potholes, and cold starts common in New England.</p>
        </div>
        <div className={"grid grid-cols-1 lg:grid-cols-3 gap-gutter"}>
          <article className={"group flex flex-col rounded-xl bg-surface-container overflow-hidden shadow-md hover:bg-surface-container-high transition-colors"}>
            <div className={"relative h-56 w-full overflow-hidden"}>
              <div className={"w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"} data-alt={"Close-up studio photograph of a Porsche flat-six engine bay undergoing a synthetic performance oil service, gleaming aluminum intake manifold, precision stainless steel tools, dark obsidian workshop lighting with subtle warm metallic highlights."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCl-ghTKH6o7i_uQGZFM6m2TK3AShcfZjnnmt7TGdin_89qwquTbWIUZodHGvq6Y0t3mvhXRFTqKA2zu8aY9i07MzTQWmFVfvPPgBMKGan1EzcC35VTCLuEsRNzPLQNk1R0_UXUnUpPJWbb_0rGtBiQeRDNoz4MEudyAZv4htz1_0Xh7x2DF2wqY6tkoYPKpfie973zvTh5PPLTNcO3c2alOHUI1LLOWa7sKhe8wtZ4')"}}></div>
              <div className={"absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"}></div>
              <span className={"absolute top-4 left-4 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm uppercase text-on-surface"}>01 • Lubrication</span>
            </div>
            <div className={"flex flex-col flex-1 justify-between p-space-lg gap-space-lg"}>
              <div className={"flex flex-col gap-space-sm"}>
                <h3 className={"font-headline-sm text-headline-sm text-on-surface"}>Oil &amp; Filter Service</h3>
                <p className={"font-body-md text-body-md text-secondary"}>Oil and filters that meet your vehicle&apos;s requirements, with intervals based on its model and driving conditions.</p>
              </div>
              <div className={"flex items-center justify-between pt-space-sm"}> <span className={"font-label-lg text-label-lg text-primary"}>Request estimate</span> <a className={"inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface hover:text-primary transition-colors"} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_outward</span> </a> </div>
            </div>
          </article>
          <article className={"group flex flex-col rounded-xl bg-surface-container overflow-hidden shadow-md hover:bg-surface-container-high transition-colors"}>
            <div className={"relative h-56 w-full overflow-hidden"}>
              <div className={"w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"} data-alt={"Macro photograph of a massive Porsche PCCB carbon-ceramic brake rotor and bright racing red 6-piston Brembo caliper behind a satin black forged wheel, dark moody garage lighting, razor-sharp mechanical detail."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCCtos64JTphQkhhcNw4fGTfow3xeuD1MxtXbiJPmOLsl59uCYnTagbQSGGYO_NxEAQA6orgn6cY2Qc2exiDDg0nLzOz84wA3PuDZkPKxj2S8V1ro1M5tczySODXmSWRQtw6EWwhCtAyUik2Z-H6MruyF3JEmecItg63ngnzC2GP2R-nqJFT3q7nFHUIgXR5Vzwofz2ABLXZyMiUCNcJ1K8Qj8T-LxTDFZnSbiK8aKZ')"}}></div>
              <div className={"absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"}></div>
              <span className={"absolute top-4 left-4 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm uppercase text-on-surface"}>02 • Braking Systems</span>
            </div>
            <div className={"flex flex-col flex-1 justify-between p-space-lg gap-space-lg"}>
              <div className={"flex flex-col gap-space-sm"}>
                <h3 className={"font-headline-sm text-headline-sm text-on-surface"}>Brake Service &amp; Corrosion Checks</h3>
                <p className={"font-body-md text-body-md text-secondary"}>Check pads, rotors, and brake-fluid condition, including wear or corrosion after a winter of road salt.</p>
              </div>
              <div className={"flex items-center justify-between pt-space-sm"}> <span className={"font-label-lg text-label-lg text-primary"}>Estimate after inspection</span> <a className={"inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface hover:text-primary transition-colors"} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_outward</span> </a> </div>
            </div>
          </article>
          <article className={"group flex flex-col rounded-xl bg-surface-container overflow-hidden shadow-md hover:bg-surface-container-high transition-colors"}>
            <div className={"relative h-56 w-full overflow-hidden"}>
              <div className={"w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"} data-alt={"German master technician using a sleek digital PIWIS diagnostic tablet next to an open BMW M3 Competition engine bay in a spotless, dark architectural motorsport workshop, subtle red and cool white LED accents."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPB_JcesTKfZBgqZT0Q6d9IJuUPpQwNddjgvzqB4AFI9t-wyzfAAp47qY0Q7Ek-dl0F5xopvf3DOQwjJdXHJeOnNiVIjn1Lvq7SCuSCi9VTIhQkHwWaa7xe_iDSP6yZaYssdCjOSv5B5ithfDBEIlFwFVuxxQKdSY5LO-gm4roDaSC44-bJiefa7nNnWYIv1TGzw8p3Wcp45GaV_Rb7coV01wY_OGxDgAPuyHfXwE0')"}}></div>
              <div className={"absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"}></div>
              <span className={"absolute top-4 left-4 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm uppercase text-on-surface"}>03 • Diagnostics &amp; Ignition</span>
            </div>
            <div className={"flex flex-col flex-1 justify-between p-space-lg gap-space-lg"}>
              <div className={"flex flex-col gap-space-sm"}>
                <h3 className={"font-headline-sm text-headline-sm text-on-surface"}>Diagnostics &amp; Cold-Start Concerns</h3>
                <p className={"font-body-md text-body-md text-secondary"}>Investigate warning lights, hard cold starts, and drivability issues with tests selected for your vehicle.</p>
              </div>
              <div className={"flex items-center justify-between pt-space-sm"}> <span className={"font-label-lg text-label-lg text-primary"}>Estimate after inspection</span> <a className={"inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface hover:text-primary transition-colors"} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_outward</span> </a> </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
