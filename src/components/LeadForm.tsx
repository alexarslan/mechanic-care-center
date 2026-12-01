"use client";

import { useState } from "react";
import { services, site } from "@/lib/site";

type Status = "idle" | "demo";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setStatus("demo");
  }

  if (status === "demo") {
    return (
      <div
        className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center"
        role="status"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <h3 className="mt-5 text-xl font-semibold">Demo only — request not sent.</h3>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          Your details were not sent or stored. Call{" "}
          <a className="text-foreground underline" href={site.phoneHref}>{site.phone}</a>
          {" "}or email{" "}
          <a className="text-foreground underline" href={`mailto:${site.email}`}>{site.email}</a>
          {" "}to contact the shop.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30"
        >
          Return to demo form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <p className="mb-5 rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-muted-foreground">
        Demo only: this form does not send or store your details.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" placeholder="Alex Rivera" required />
        <Field label="Phone" name="phone" type="tel" placeholder="(555) 123-4567" required />
        <Field label="Email" name="email" type="email" placeholder="you@email.com" />
        <Field label="Vehicle" name="vehicle" placeholder="2019 BMW M340i" />
      </div>

      <div className="mt-4">
        <label htmlFor="service" className="mb-1.5 block text-xs font-medium text-muted-foreground">
          What do you need?
        </label>
        <select
          id="service"
          name="service"
          defaultValue=""
          className="w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition-colors focus:border-primary"
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure — help me">Not sure — help me</option>
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
          Anything we should know? <span className="text-muted-foreground/60">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Noises, warning lights, preferred drop-off time..."
          className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition-colors focus:border-primary"
        />
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01] disabled:opacity-60 glow-primary"
      >
        Preview Demo Request
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        No spam. No obligation. We&apos;ll confirm within business hours.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition-colors focus:border-primary"
      />
    </div>
  );
}