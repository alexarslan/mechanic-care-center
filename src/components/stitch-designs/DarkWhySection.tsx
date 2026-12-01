export default function DarkWhySection() {
  return (
<section className={"w-full bg-surface-container-low py-20 lg:py-28"} id={"why"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col lg:flex-row items-center gap-space-xl lg:gap-16"}>
        <div className={"w-full lg:w-1/2"}>
          <div className={"relative rounded-xl overflow-hidden shadow-xl aspect-[4/3]"}>
            <div className={"w-full h-full bg-cover bg-center"} data-alt={"Editorial wide-angle photograph of a spotless, climate-controlled German performance workshop. Two Porsche 911s on flush-mounted hydraulic lifts, brushed aluminum tool cabinets, dark epoxy floors reflecting overhead linear lighting, master technician inspecting a suspension assembly."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVC6mynVPpsLSR0MlmvDm5cuFWgpSIvoKJKmjkZKnn49kvDLy9jy7Qqm6OjtvyFqTCMg_Xix53tkFU2lsFSgreAi7iRBKGh-89XQae4tqlStUwHYmuBuke2LMoLiclcRCeDte1DrAJr-OKju7A_TzQnVs5rjC7wd78SKd2ZGsiPtjDBmH2lmlUGZ_m1Oj4xlXmJiDoA3URk75beKyXsgACGnTgWM_8ucJ03d89tPXg')"}}></div>
            <div className={"absolute inset-0 bg-gradient-to-tr from-surface-container-lowest/70 via-transparent to-transparent"}></div>
            <div className={"absolute bottom-6 left-6 px-4 py-3 rounded-xl bg-surface-container/90 backdrop-blur-md"}> <span className={"font-label-sm text-label-sm uppercase text-primary block"}>Facility Standard</span> <span className={"font-title-md text-title-md text-on-surface"}>ISO-Clean Motorsport Bays</span> </div>
          </div>
        </div>
        <div className={"w-full lg:w-1/2 flex flex-col gap-space-lg"}>
          <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>02 / Philosophy</span>
          <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>Dealership-Grade Precision, Independent Craftsmanship</h2>
          <p className={"font-body-lg text-body-lg text-secondary"}>We founded Apex Precision to bridge the gap between sterile dealership service drives and uncompromising motorsport engineering. Every vehicle is assigned to a single master technician who documents every torque spec, fluid sample, and diagnostic log.</p>
          <div className={"grid grid-cols-2 gap-gutter pt-space-sm"}>
            <div className={"flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container"}> <span className={"font-headline-md text-headline-md text-on-surface"}>100%</span> <span className={"font-body-md text-body-md text-secondary"}>OEM &amp; Motorsport Spec Parts</span> </div>
            <div className={"flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container"}> <span className={"font-headline-md text-headline-md text-on-surface"}>Direct</span> <span className={"font-body-md text-body-md text-secondary"}>Technician-to-Owner Consults</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
