export default function LightFooter() {
  return (
<footer className={"w-full bg-surface-container-low py-space-xl"}>
      <div className={"max-w-7xl mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-space-lg"}>
        <div>
          <p className={"font-headline-sm text-headline-sm text-on-surface mb-space-xs"}>Kraftwerk Motorsport</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-md"}>Precision German Sports Car Engineering</p>
          <p className={"font-label-md text-label-md text-on-surface-variant"}>© 2025 Kraftwerk Motorsport. All rights reserved.</p>
        </div>
        <div>
          <p className={"font-label-lg text-label-lg text-on-surface mb-space-sm"}>Service Hours</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Mon – Fri: 7:30 AM – 6:00 PM</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Sat: 9:00 AM – 2:00 PM</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Sun: Closed</p>
        </div>
        <div>
          <p className={"font-label-lg text-label-lg text-on-surface mb-space-sm"}>Workshop</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>742 Autobahn Way, Suite 100</p>
          <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Stuttgart District, CA 90210</p>
        </div>
      </div>
    </footer>
  );
}
