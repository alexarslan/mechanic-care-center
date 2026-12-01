"use client";

export default function StitchLightContactInformation() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col gap-space-xs">
<label class="font-label-technical text-label-technical uppercase text-on-surface font-bold tracking-wider">
                4. Your Contact Details
              </label>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Full Legal Name" required="" type="text"/>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Mobile Phone (for video link)" required="" type="tel"/>
<input class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" placeholder="Email Address" required="" type="email"/>
</div>
</div>` }}
    />
  );
}
