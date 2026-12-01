"use client";

export default function StitchDarkContactInformation() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Full Name</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Dr. Jonathan Vance" required="" type="text"/>
</div>
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Mobile Phone (For 4K Video SMS)</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="(555) 019-2834" required="" type="tel"/>
</div>
</div>` }}
    />
  );
}
