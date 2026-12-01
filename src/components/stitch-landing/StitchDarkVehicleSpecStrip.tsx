"use client";

export default function StitchDarkVehicleSpecStrip() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-1 sm:grid-cols-4 gap-space-sm">
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Year</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="2022" type="text"/>
</div>
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Make</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Audi / Ford" type="text"/>
</div>
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Model</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="RS6 / F-150" type="text"/>
</div>
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Mileage</label>
<input class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="38,400" type="text"/>
</div>
</div>` }}
    />
  );
}
