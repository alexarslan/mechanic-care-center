export default function DarkFooter() {
  return (
<footer className={"w-full bg-surface-container-low py-space-xl"}>
      <div className={"max-w-[1440px] mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-gutter"}>
        <div className={"flex flex-col gap-space-sm"}>
          <span className={"font-title-md text-title-md text-on-surface"}>Apex Precision</span>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>Kraftwerk Motorsport • German Performance Specialists</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Workshop Hours</span>
          <p className={"font-body-md text-body-md text-on-surface"}>Mon – Fri: 08:00 – 18:00</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>Sat: By Appointment</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Location</span>
          <p className={"font-body-md text-body-md text-on-surface"}>740 Motorsport Way, Suite B</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>© 2025 Apex Precision. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
