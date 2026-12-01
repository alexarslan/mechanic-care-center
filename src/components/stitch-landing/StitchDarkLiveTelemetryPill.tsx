"use client";

export default function StitchDarkLiveTelemetryPill() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="inline-flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-xs rounded-full shadow-sm w-fit">
<span class="flex h-2 w-2 relative">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
<span class="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
</span>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-tertiary">Live Bay Telemetry Active</span>
<span class="text-on-surface-variant font-label-sm text-label-sm">•</span>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Openings in Bay 02 & 04</span>
</div>` }}
    />
  );
}
