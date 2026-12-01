"use client";

export default function StitchDarkLoanerCheckbox() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container-low p-space-sm rounded flex items-center justify-between">
<label class="flex items-center gap-space-sm cursor-pointer select-none">
<input checked="" class="w-4 h-4 rounded bg-surface-container-lowest accent-primary-container" type="checkbox"/>
<span class="font-label-md text-label-md text-on-surface">Request Complimentary Loaner Vehicle</span>
</label>
<span class="font-label-sm text-label-sm text-tertiary uppercase">Fleet Available</span>
</div>` }}
    />
  );
}
