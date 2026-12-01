import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function DarkWhySection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-20 lg:py-28"} id={"why"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col lg:flex-row items-center gap-space-xl lg:gap-16"}>
        <div className={"w-full lg:w-1/2"}>
          <div className={"relative rounded-xl overflow-hidden shadow-xl aspect-[4/3]"}>
            <div className={"w-full h-full bg-cover bg-center"} data-alt={"Editorial wide-angle photograph of a spotless, climate-controlled German performance workshop. Two Porsche 911s on flush-mounted hydraulic lifts, brushed aluminum tool cabinets, dark epoxy floors reflecting overhead linear lighting, master technician inspecting a suspension assembly."} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVC6mynVPpsLSR0MlmvDm5cuFWgpSIvoKJKmjkZKnn49kvDLy9jy7Qqm6OjtvyFqTCMg_Xix53tkFU2lsFSgreAi7iRBKGh-89XQae4tqlStUwHYmuBuke2LMoLiclcRCeDte1DrAJr-OKju7A_TzQnVs5rjC7wd78SKd2ZGsiPtjDBmH2lmlUGZ_m1Oj4xlXmJiDoA3URk75beKyXsgACGnTgWM_8ucJ03d89tPXg')"}}></div>
            <div className={"absolute inset-0 bg-gradient-to-tr from-surface-container-lowest/70 via-transparent to-transparent"}></div>
            <div className={"absolute bottom-6 left-6 px-4 py-3 rounded-xl bg-surface-container/90 backdrop-blur-md"}> <span className={"font-label-sm text-label-sm uppercase text-primary block"}>{c.areaShort}</span> <span className={"font-title-md text-title-md text-on-surface"}>Service for New England Roads</span> </div>
          </div>
        </div>
        <div className={"w-full lg:w-1/2 flex flex-col gap-space-lg"}>
          <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>02 / Philosophy</span>
          <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>{c.headline}</h2>
          <p className={"font-body-lg text-body-lg text-secondary"}>{c.city}-area vehicles face stop-and-go traffic, rough pavement, road salt, and sharp seasonal temperature changes. Service recommendations should start with the car and the way it is driven.</p>
          <div className={"grid grid-cols-2 gap-gutter pt-space-sm"}>
            <div className={"flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container"}> <span className={"font-headline-md text-headline-md text-on-surface"}>Winter</span> <span className={"font-body-md text-body-md text-secondary"}>Salt and corrosion checks</span> </div>
            <div className={"flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container"}> <span className={"font-headline-md text-headline-md text-on-surface"}>Spring</span> <span className={"font-body-md text-body-md text-secondary"}>Tire and suspension checks</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
