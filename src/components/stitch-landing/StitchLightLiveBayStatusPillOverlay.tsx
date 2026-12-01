"use client";

export default function StitchLightLiveBayStatusPillOverlay() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="absolute top-4 left-4 right-4 bg-inverse-surface/95 backdrop-blur-md p-space-md rounded-lg text-inverse-on-surface shadow-lg">
<div class="flex items-center justify-between pb-space-xs">
<div class="flex items-center gap-space-xs">
<span class="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse"></span>
<span class="font-label-technical text-label-technical uppercase tracking-wider font-bold">Bay #04 Diagnostic Feed</span>
</div>
<span class="font-label-technical text-label-technical text-primary-fixed-dim">ONLINE</span>
</div>
<div class="grid grid-cols-3 gap-space-xs text-center pt-space-xs">
<div class="bg-inverse-on-surface/10 rounded p-1">
<div class="font-label-technical text-label-technical text-secondary-fixed">TORQUE CAL</div>
<div class="font-title-lg text-title-lg font-bold">142 Nm</div>
</div>
<div class="bg-inverse-on-surface/10 rounded p-1">
<div class="font-label-technical text-label-technical text-secondary-fixed">ECU SCAN</div>
<div class="font-title-lg text-title-lg font-bold text-primary-fixed-dim">0 FAULT</div>
</div>
<div class="bg-inverse-on-surface/10 rounded p-1">
<div class="font-label-technical text-label-technical text-secondary-fixed">BATTERY</div>
<div class="font-title-lg text-title-lg font-bold">12.8 V</div>
</div>
</div>
</div>` }}
    />
  );
}
