export default function LightFooter() {
  return (
<footer className={"w-full bg-surface-container-low py-space-xl"}>
      <div className={"max-w-7xl mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-space-lg"}>
        <div>
          <p className={"font-headline-sm text-headline-sm text-on-surface mb-space-xs"}>Apex German Auto Care</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-md"}>German auto service for Boston &amp; Greater Boston</p>
          <p className={"font-label-md text-label-md text-on-surface-variant"}>© 2026 Apex German Auto Care. All rights reserved.</p>
        </div>
        <div>
          <p className={"font-label-lg text-label-lg text-on-surface mb-space-sm"}>Local driving conditions</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Winter road salt and cold starts</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Potholes and rough pavement</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>City traffic and short trips</p>
        </div>
        <div>
          <p className={"font-label-lg text-label-lg text-on-surface mb-space-sm"}>Service Area</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Boston · Cambridge · Somerville</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Brookline · Newton · Quincy</p>
        </div>
      </div>
    </footer>
  );
}
