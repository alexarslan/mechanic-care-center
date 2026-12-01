"use client";

export default function StitchLightEmergencyDispatchHighlightStrip() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<section class="w-full bg-inverse-surface text-inverse-on-surface py-space-lg">
<div class="max-w-7xl mx-auto px-margin-mobile lg:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-space-md">
<div class="flex items-center gap-space-md">
<div class="w-12 h-12 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[28px]">fmd_bad</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-inverse-on-surface">Stranded or Broken Down Right Now?</h3>
<p class="font-body-sm text-body-sm text-secondary-fixed">Immediate priority flatbed towing and direct drop-off to our secure diagnostic bays.</p>
</div>
</div>
<div class="flex items-center gap-space-md w-full md:w-auto">
<a class="w-full md:w-auto inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm rounded bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors shadow-md" href="tel:5558392886">
<span class="material-symbols-outlined text-[20px]">local_shipping</span>
<span>Dispatch Hotline: (555) 839-2886</span>
</a>
</div>
</div>
</section>` }}
    />
  );
}
