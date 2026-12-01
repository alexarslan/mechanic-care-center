"use client";

export default function StitchLightVehicleSpecsRow() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col gap-space-xs">
<label class="font-label-technical text-label-technical uppercase text-on-surface font-bold tracking-wider">
                1. Vehicle Specifications
              </label>
<div class="grid grid-cols-1 sm:grid-cols-4 gap-space-sm">
<div>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Year (e.g. 2022)" required="" type="text"/>
</div>
<div>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Make (e.g. Toyota)" required="" type="text"/>
</div>
<div>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Model (e.g. RAV4)" required="" type="text"/>
</div>
<div>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Est. Mileage" type="text"/>
</div>
</div>
</div>` }}
    />
  );
}
