"use client";

export default function StitchDarkOperatingHoursList() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col gap-space-xs font-body-sm text-body-sm">
<div class="flex justify-between py-space-xs bg-surface-container-low px-space-sm rounded">
<span class="text-on-surface-variant">Monday – Friday</span>
<span class="text-on-surface font-semibold">06:30 AM – 07:00 PM</span>
</div>
<div class="flex justify-between py-space-xs bg-surface-container-low px-space-sm rounded">
<span class="text-on-surface-variant">Saturday (Dyno Tuning Only)</span>
<span class="text-on-surface font-semibold">07:00 AM – 05:00 PM</span>
</div>
<div class="flex justify-between py-space-xs bg-surface-container-low px-space-sm rounded">
<span class="text-on-surface-variant">Sunday Tow Recovery</span>
<span class="text-secondary font-semibold">24/7 Rapid Standby</span>
</div>
</div>
</div>` }}
    />
  );
}
