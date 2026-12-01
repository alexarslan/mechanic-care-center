export default function CenteredHeroSection() {
  return (
<section className="relative w-full min-h-[839px] flex items-center justify-center overflow-hidden">
      <div className={"absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-1000"} data-alt={"Wide architectural interior photograph of a spotless luxury German automotive workshop. A classic air-cooled Porsche 911 and a modern BMW M4 CSL sit on hydraulic scissor lifts. Polished light grey epoxy floors, organized brushed aluminum tool cabinets, natural daylight streaming through tall industrial windows, and warm editorial tones."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCYQ_ijZZwMQHWS2p3PZY2iN63PTiN7_1y6Nt6oBKT7qwQ5isS6idoT0WOi6eSSm7dJCwJeMpa_Ej9omIHYWZn-1aGo_gxjNv1nQYoVzw-jHeZGhQJmOic-hIPez64ULf2fhH4gahHtcpQyitpeN-yUcSHoyC8j0cS8aeH0_fv0rYg03hjssJMGIpnjBOH68lbLu9gZyRk7M1mFT4XY1EOLZi8Ru31KITi7tV3IhBb8')"}}></div>
      <div className={"absolute inset-0 bg-gradient-to-b from-on-surface/75 via-on-surface/55 to-on-surface/85"}></div>
      <div className={"relative z-10 max-w-4xl mx-auto px-6 pt-28 pb-20 text-center flex flex-col items-center"}>
        <div className={"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/90 backdrop-blur-md text-on-surface mb-8 shadow-sm"}> <span className={"w-2 h-2 rounded-full bg-tertiary"}></span> <span className={"font-label text-xs uppercase tracking-[0.2em] font-semibold text-on-surface"}>Boston &amp; Greater Boston</span> </div>
        <h1 className={"font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-on-primary leading-[1.08] tracking-tight mb-6"}>German Auto Care for New England Roads.</h1>
        <p className={"font-body text-base sm:text-lg text-on-primary/85 max-w-2xl leading-relaxed mb-10"}>Maintenance and diagnostics for BMW, Mercedes-Benz, Porsche, Audi, VW, and MINI—with seasonal attention to road salt, potholes, and cold starts.</p>
        <div className={"flex flex-col sm:flex-row items-center gap-4"}> <a className={"px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-semibold tracking-wide shadow-xl hover:opacity-95 transition-all"} data-scroll-target={"contact-quote"} href={"#contact-quote"}>Get a Quote</a> <a className={"px-8 py-4 rounded-lg bg-surface/90 backdrop-blur-md text-on-surface font-body text-sm font-semibold tracking-wide hover:bg-surface transition-all"} data-scroll-target={"services"} href={"#services"}>Explore Services</a> </div>
      </div>
    </section>
  );
}
