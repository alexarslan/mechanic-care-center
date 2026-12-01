"use client";

export default function StitchLightSuccessAlertPlaceholder() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="hidden p-space-md bg-surface-container-high text-on-surface rounded-lg flex items-center gap-space-sm" id="bookingSuccess">
<span class="material-symbols-outlined text-primary text-[24px]">task_alt</span>
<div>
<p class="font-label-lg text-label-lg font-bold">Appointment Intake Received!</p>
<p class="font-body-sm text-body-sm text-secondary">A service advisor will review your vehicle specs and send confirmation via SMS shortly.</p>
</div>
</div>
</form>
</div>` }}
    />
  );
}
