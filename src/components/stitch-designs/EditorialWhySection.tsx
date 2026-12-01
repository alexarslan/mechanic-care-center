import Image from "next/image";

export default function EditorialWhySection() {
  return (
<section className={"w-full bg-surface-container-low py-24 lg:py-32"} id={"why"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"}>
          <div className={"lg:col-span-5"}>
            <span className={"font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3"}>02 / The Atelier</span>
            <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface leading-tight mb-6"}>Craftsmanship Rooted in Stuttgart &amp; Munich.</h2>
            <p className={"font-body text-base text-on-surface-variant leading-relaxed mb-6"}>Founded by former factory motorsport engineers, Kraftwerk Motorsport was built on a singular conviction: independent service should surpass the dealership experience in both technical rigor and personal transparency.</p>
            <p className={"font-body text-base text-on-surface-variant leading-relaxed mb-8"}>Our climate-controlled facility features flush-mounted scissor lifts, dedicated clean-room engine assembly bays, and direct technician-to-owner communication—ensuring your vehicle is treated with the reverence it deserves.</p>
            <div className={"grid grid-cols-2 gap-6 pt-4"}>
              <div className={"bg-surface-container-lowest p-5 rounded-xl shadow-sm"}>
                <p className={"font-headline text-2xl font-bold text-primary mb-1"}>100%</p>
                <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>OEM &amp; Motorsport Parts</p>
              </div>
              <div className={"bg-surface-container-lowest p-5 rounded-xl shadow-sm"}>
                <p className={"font-headline text-2xl font-bold text-primary mb-1"}>4,800+</p>
                <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>Vehicles Serviced</p>
              </div>
            </div>
          </div>
          <div className={"lg:col-span-7"}>
            <div className={"rounded-xl overflow-hidden shadow-xl bg-surface-container aspect-[16/10]"}> <Image className={"w-full h-full object-cover"} alt={"Wide architectural interior photograph of a luxury German automotive workshop, immaculate white epoxy floors, neatly organized tool cabinets, a classic air-cooled Porsche 911 and a modern Mercedes-AMG GT on lifts, soft natural skylight illumination."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCUQ6an_eRs-ebjAH7kVJupvEhnqhNE5P6NE6ROB41mO-nFv43aTzebktL3teQiBlilKIEO20aN0eWb8iZiMzNLia0wpipbFWElmPiikQvgb1-EC7Vjx1zQPLf5EgVScumgjVPzkBncD1mFNiPLuK9jRbzua9gmPfDAp6DH5O2r0qftSzriY3dyKuC55_6-RzDmja8kY4zA6QsBcqaNkc80Cb3XxkPtbVHTlGOMEzDO"} width={1600} height={1000} unoptimized /> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
