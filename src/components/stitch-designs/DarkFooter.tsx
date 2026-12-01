export default function DarkFooter() {
  return (
<footer className={"w-full bg-surface-container-low py-space-xl"}>
      <div className={"max-w-[1440px] mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-gutter"}>
        <div className={"flex flex-col gap-space-sm"}>
          <span className={"font-title-md text-title-md text-on-surface"}>Apex German Auto Care</span>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>German auto service for Boston &amp; Greater Boston</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Local conditions</span>
          <p className={"font-body-md text-body-md text-on-surface"}>Winter road salt and cold starts</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>Potholes and stop-and-go traffic</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Service area</span>
          <p className={"font-body-md text-body-md text-on-surface"}>Boston · Cambridge · Somerville</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>© 2026 Apex German Auto Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
