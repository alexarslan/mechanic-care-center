"use client";

export default function StitchLightServiceSelectionRow() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col gap-space-xs">
<label class="font-label-technical text-label-technical uppercase text-on-surface font-bold tracking-wider">
                2. Requested Service Category
              </label>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<select class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" required="">
<option disabled="" selected="" value="">Select Primary Service Tier</option>
<option value="oil">Full Synthetic Oil &amp; Filter Service ($49.99+)</option>
<option value="brakes">Brake Pad &amp; Rotor Precision Service ($149.99+)</option>
<option value="diag">Computer Diagnostic &amp; Telemetry Scan ($89.00)</option>
<option value="tires">Tire Rotation &amp; Road-Force Balance ($39.99+)</option>
<option value="major">Factory 30k / 60k / 90k Major Maintenance</option>
<option value="ac">A/C Climate Control Re-charge &amp; Leak Test</option>
<option value="suspension">Suspension, Struts &amp; Steering Alignment</option>
<option value="other">General Inspection / Other Mechanical Issue</option>
</select>
<select class="w-full h-11 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container" required="">
<option disabled="" selected="" value="">Preferred Drop-off Window</option>
<option value="morning">Morning Express (7:00 AM – 10:00 AM)</option>
<option value="midday">Midday Drop (10:00 AM – 2:00 PM)</option>
<option value="afternoon">Afternoon (2:00 PM – 5:00 PM)</option>
<option value="afterhours">After-Hours Key Drop Box (Anytime)</option>
</select>
</div>
</div>` }}
    />
  );
}
