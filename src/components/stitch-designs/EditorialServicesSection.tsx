import Image from "next/image";

export default function EditorialServicesSection() {
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"services"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mb-20"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3"}>01 / Curated Maintenance</span>
          <h2 className={"font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface leading-tight mb-5"}>Precision Services Tailored to Your Marque.</h2>
          <p className={"font-body text-base text-on-surface-variant leading-relaxed"}>Every intervention is executed using OEM-spec tooling, factory-approved fluids, and documented torque-calibrated procedures.</p>
        </div>
        <div className={"space-y-24 lg:space-y-32"}>
          <div className={"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"}>
            <div className={"lg:col-span-6"}>
              <div className={"rounded-xl overflow-hidden shadow-lg bg-surface-container aspect-[16/11]"}> <Image className={"w-full h-full object-cover"} alt={"Close-up editorial photograph of a master technician pouring golden synthetic motor oil into a precision German flat-six engine bay in a spotless modern workshop, soft natural lighting, shallow depth of field, clean silver and charcoal tones."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuDySD7b4BdMcCkJ-sSzu81qD7iM4io17NUnH_zWn_HbMYlW-ElzneYtjEhwnxF2zfN7_AXTXLGnoFIadV-ndsYld8_0Md8Qxzl9zoPlGoUTtz_ek9myMhXkF6E84MJqNJHD-NKidUca2wzmlkIyZYXm24LRWZomrL7Q7gywvtBDmXtfLkkZK4YxLlaZ9iEgnLNT-UWvql8FIIUlTLm8HSyL-MxatPGD6YLEAx7_AWpi"} width={1600} height={1000} unoptimized /> </div>
            </div>
            <div className={"lg:col-span-6 lg:pl-6"}>
              <span className={"font-label text-xs uppercase tracking-widest text-tertiary font-semibold block mb-3"}>Service 01 • Lubrication</span>
              <h3 className={"font-headline text-2xl sm:text-3xl font-bold text-on-surface mb-4"}>Oil Changes: Synthetic Performance Oil &amp; Filter</h3>
              <p className={"font-body text-base text-on-surface-variant leading-relaxed mb-6"}>High-revving naturally aspirated and twin-turbocharged German powerplants demand uncompromising thermal stability. We exclusively utilize Liqui Moly, Motul, and Porsche A40/C40-approved full-synthetic formulations paired with OEM Mann-Filter cartridges and magnetic drain plug inspections.</p>
              <ul className={"space-y-2.5 mb-8 text-sm text-on-surface font-body"}>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>Used oil analysis &amp; metallic particulate inspection</span> </li>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>OEM crush washers, seals, and factory service interval reset</span> </li>
              </ul>
              <a className={"inline-flex items-center gap-2 text-primary font-body text-sm font-semibold hover:underline"} href={"#contact-quote"}> <span>Schedule Lubrication Service</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_forward</span> </a>
            </div>
          </div>
          <div className={"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"}>
            <div className={"lg:col-span-6 lg:order-2"}>
              <div className={"rounded-xl overflow-hidden shadow-lg bg-surface-container aspect-[16/11]"}> <Image className={"w-full h-full object-cover"} alt={"Detailed studio photograph of a Porsche PCCB carbon-ceramic brake rotor and bright yellow six-piston monobloc caliper behind a dark forged alloy wheel, crisp architectural lighting, high-contrast metallic textures."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuDt17IARi5ZR3jEcjmNhdXj5tKE6CQIbaasZsVd3Wqe4kEYFkIAqUapFgTdT3ZQWED-VFO4OBtlieTHhMVzyP-ann2FA0AzjcSfvseD4WU63ZhsrsmF48aIWmSs6iwvlhU1Olm1qMlekvlFiw-HQ9rc8yIWvptKY8cEUGn7NNMLSfzup4H-kMIuD4mZAnvvtQESUMrWeoKuEuIHKRH6Lov-HftiHQ2O6pQ2f8fQXjzy"} width={1600} height={1000} unoptimized /> </div>
            </div>
            <div className={"lg:col-span-6 lg:order-1 lg:pr-6"}>
              <span className={"font-label text-xs uppercase tracking-widest text-tertiary font-semibold block mb-3"}>Service 02 • Stopping Power</span>
              <h3 className={"font-headline text-2xl sm:text-3xl font-bold text-on-surface mb-4"}>Brake Jobs: Carbon-Ceramic &amp; Steel Rotor Service</h3>
              <p className={"font-body text-base text-on-surface-variant leading-relaxed mb-6"}>From street-driven M3s to track-prepped GT3s, we service both PCCB carbon-ceramic systems and two-piece floating steel rotors. Every brake overhaul includes precision caliper cleaning, high-boiling-point Castrol SRF or Endless RF-650 fluid flushes, and pad-bedding protocols.</p>
              <ul className={"space-y-2.5 mb-8 text-sm text-on-surface font-body"}>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>Carboteq density measurement for carbon-ceramic discs</span> </li>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>Stainless braided lines &amp; motorsport fluid pressure bleed</span> </li>
              </ul>
              <a className={"inline-flex items-center gap-2 text-primary font-body text-sm font-semibold hover:underline"} href={"#contact-quote"}> <span>Request Brake Inspection</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_forward</span> </a>
            </div>
          </div>
          <div className={"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"}>
            <div className={"lg:col-span-6"}>
              <div className={"rounded-xl overflow-hidden shadow-lg bg-surface-container aspect-[16/11]"}> <Image className={"w-full h-full object-cover"} alt={"Editorial photograph of a clean German automotive diagnostic bay with a BMW M4 on a flush-mounted hydraulic lift, technician using a factory diagnostic tablet beside an open carbon-fiber hood, cool daylight and neutral concrete aesthetic."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuDk7K7u1r9s6zUmhcp380Phj3G0DDEMSwTl7k1bWJQwKsNiDcsd6NCsxridyYO-xgyWefJoOzIeOyGi7Wvarc7FKeNpiiyjICWpAJ6CKbHOLYrj8bD08Kfg8V8CsDWv1Pf1i2PwBlblta-atJKUS-yCq0081OwaRsZdmLmNbdesVGbHM41J-OItQsi_3_Xmny7LjvM1K16N4t6vLSpK8bLkY597jWET0L-sTWQYpb0b"} width={1600} height={1000} unoptimized /> </div>
            </div>
            <div className={"lg:col-span-6 lg:pl-6"}>
              <span className={"font-label text-xs uppercase tracking-widest text-tertiary font-semibold block mb-3"}>Service 03 • Calibration</span>
              <h3 className={"font-headline text-2xl sm:text-3xl font-bold text-on-surface mb-4"}>Tune-Ups: Factory Diagnostics &amp; Performance Calibration</h3>
              <p className={"font-body text-base text-on-surface-variant leading-relaxed mb-6"}>Modern German performance vehicles rely on intricate networks of sensors, valvetronic actuators, and dual-clutch mechatronics. Using factory PIWIS, ISTA, and XENTRY systems, we perform comprehensive ignition, fuel-injection, and ECU/TCU calibrations.</p>
              <ul className={"space-y-2.5 mb-8 text-sm text-on-surface font-body"}>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>Factory PIWIS, ISTA &amp; XENTRY module fault diagnostics</span> </li>
                <li className={"flex items-center gap-3"}> <span className={"material-symbols-outlined text-primary text-[18px]"}>check_circle</span> <span>Spark plugs, coil packs, PDK/DCT fluid &amp; corner-balance</span> </li>
              </ul>
              <a className={"inline-flex items-center gap-2 text-primary font-body text-sm font-semibold hover:underline"} href={"#contact-quote"}> <span>Book Diagnostic Session</span> <span className={"material-symbols-outlined text-[16px]"}>arrow_forward</span> </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
