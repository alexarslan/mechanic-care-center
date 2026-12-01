"use client";

export default function StitchDarkServiceCategoryPreferredDate() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Primary Calibration / Service</label>
<select class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container">
<option>Full Synthetic Oil & Micro-Filter ($49.99)</option>
<option>Precision Brake System Service ($149.99/axle)</option>
<option>Advanced ECU Diagnostics ($89.00 - Waived)</option>
<option>Road-Force Wheel Balancing ($39.99/corner)</option>
<option>General Inspection & Roadworthiness Scan</option>
<option>A/C Thermal Overhaul & Evacuation</option>
</select>
</div>
<div>
<label class="font-label-sm text-label-sm uppercase text-on-surface-variant block mb-space-xs">Preferred Drop-Off Window</label>
<select class="w-full bg-surface-container-lowest text-on-surface px-space-md py-space-sm rounded font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container">
<option>Tomorrow Morning (07:00 - 09:00 AM)</option>
<option>Tomorrow Mid-Day (11:00 - 01:00 PM)</option>
<option>Tomorrow Afternoon (02:00 - 04:00 PM)</option>
<option>Saturday Dyno Slot (08:00 - 11:00 AM)</option>
</select>
</div>
</div>` }}
    />
  );
}
