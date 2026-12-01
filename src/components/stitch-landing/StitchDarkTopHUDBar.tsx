"use client";

export default function StitchDarkTopHUDBar() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex items-center justify-between pb-space-sm mb-space-sm bg-surface-container-low -mx-space-md -mt-space-md p-space-md">
<div class="flex items-center gap-space-xs">
<span class="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse"></span>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface">Telemetry Bay 01</span>
<span class="bg-surface-container-high text-tertiary font-label-sm text-label-sm px-space-xs py-0.5 rounded">CAN 2.0B</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">LIVE LINKED</span>
</div>` }}
    />
  );
}
