"use client";

export default function StitchLightSectionHeader() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs max-w-2xl">
<div class="inline-flex items-center gap-2 text-primary font-label-technical text-label-technical font-bold uppercase tracking-widest">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
            Precise Diagnostic Tiers
          </div>
<h2 class="font-headline-lg text-headline-lg text-on-surface">
            Calibrated Maintenance &amp; Repair
          </h2>
<p class="font-body-md text-body-md text-secondary">
            No surprise upcharges. Every service tier includes full digital fluid telemetry and our comprehensive 48-point safety check with photographic proof.
          </p>
</div>
<div class="hidden sm:flex items-center gap-space-xs bg-surface-container px-space-md py-space-xs rounded-full">
<span class="material-symbols-outlined text-[18px] text-primary">price_check</span>
<span class="font-label-technical text-label-technical uppercase text-on-surface font-semibold">100% Upfront Written Quotes</span>
</div>
</div>` }}
    />
  );
}
