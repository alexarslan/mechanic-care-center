export default function CenteredHeroSection() {
  return (
<section className="relative w-full min-h-[839px] flex items-center justify-center overflow-hidden">
      <div className={"absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-1000"} data-alt={"Atmospheric editorial photograph of a silver Porsche 911 GT3 and a matte black Mercedes-AMG GT parked inside a pristine, minimalist German automotive atelier. Soft diffused overhead studio lighting illuminates brushed concrete floors, crisp architectural lines, and subtle warm archival gold reflections on the bodywork. High-contrast, gallery-inspired luxury motorsport aesthetic."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDiA7ZIm1rolfErsqjVdLd5STfLiU4A-cffGy2HePXmZX4f_I6MpGy6HmgyFdD5rrV45ziU_dl712-Up9n0XBz4iy_qMaCBiVJcLwNGuPXFx8aWzynhJ7wNgAfHHLRvTviWs6D35cG43f2FmsYEnxOWSaJ1w65h9GBzWcp6yuLi3_nnFcyfNdavBUqGgC_RzQh4ibrswMBXGnCwBfn-wlDgNk_TOU491TdSJSImtqca')"}}></div>
      <div className={"absolute inset-0 bg-gradient-to-b from-on-surface/75 via-on-surface/55 to-on-surface/85"}></div>
      <div className={"relative z-10 max-w-4xl mx-auto px-6 pt-28 pb-20 text-center flex flex-col items-center"}>
        <div className={"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/90 backdrop-blur-md text-on-surface mb-8 shadow-sm"}> <span className={"w-2 h-2 rounded-full bg-tertiary"}></span> <span className={"font-label text-xs uppercase tracking-[0.2em] font-semibold text-on-surface"}>Stuttgart-Trained Master Technicians</span> </div>
        <h1 className={"font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-on-primary leading-[1.08] tracking-tight mb-6"}>Curated Engineering for German Icons.</h1>
        <p className={"font-body text-base sm:text-lg text-on-primary/85 max-w-2xl leading-relaxed mb-10"}>Dedicated to the preservation, calibration, and bespoke maintenance of Porsche, BMW M, Mercedes-AMG, and Audi Sport automobiles.</p>
        <div className={"flex flex-col sm:flex-row items-center gap-4"}> <a className={"px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-semibold tracking-wide shadow-xl hover:opacity-95 transition-all"} data-scroll-target={"contact-section"} href={"#contact-section"}>Get a Quote</a> <a className={"px-8 py-4 rounded-lg bg-surface/90 backdrop-blur-md text-on-surface font-body text-sm font-semibold tracking-wide hover:bg-surface transition-all"} data-scroll-target={"services-section"} href={"#services-section"}>Explore Services</a> </div>
      </div>
    </section>
  );
}
