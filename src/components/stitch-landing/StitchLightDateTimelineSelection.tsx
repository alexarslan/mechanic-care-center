"use client";

export default function StitchLightDateTimelineSelection() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col gap-space-xs">
<label class="font-label-technical text-label-technical uppercase text-on-surface font-bold tracking-wider">
                3. Preferred Date &amp; Notes
              </label>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" required="" type="date"/>
<div class="flex items-center px-space-sm bg-surface-container-low rounded">
<label class="inline-flex items-center gap-space-xs cursor-pointer text-on-surface font-body-sm text-body-sm select-none">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0" type="checkbox"/>
<span>I request a complimentary loaner vehicle</span>
</label>
</div>
</div>
<textarea class="w-full mt-space-xs p-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Describe symptoms, strange noises, warning lights, or specific service requests..." rows="3"></textarea>
</div>` }}
    />
  );
}
