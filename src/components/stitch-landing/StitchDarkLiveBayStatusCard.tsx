"use client";

export default function StitchDarkLiveBayStatusCard() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-md shadow-md">
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Live Workstation Status</span>
<span class="font-label-sm text-label-sm text-tertiary flex items-center gap-space-xs">
<span class="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
              7 / 8 Bays Active
            </span>
</div>` }}
    />
  );
}
