"use client";

export default function StitchLightTrustBadgeMiniIndicator() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded-full self-start">
<span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1;">verified</span>
<span class="font-label-technical text-label-technical uppercase tracking-widest text-on-surface font-bold">
            Apex Certified Facility • Master Technicians
          </span>
</div>
<div class="flex flex-col gap-space-sm">
<h1 class="font-display-hero text-display-hero text-on-surface tracking-tight leading-[1.08]">
            Precision Automotive Care <span class="text-primary-container">You Can Trust.</span>
</h1>
<p class="font-body-lg text-body-lg text-secondary max-w-xl">
            Clean, clinical automotive excellence engineered to OEM tolerances. Transparent digital inspections, guaranteed pricing, and lifetime craftsmanship warranties backed by ASE-certified master mechanics.
          </p>
</div>` }}
    />
  );
}
