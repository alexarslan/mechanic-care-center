"use client";
import { useState, type FormEvent } from "react";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
import BostonAreaMap from "./BostonAreaMap";

export default function CenteredContactSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full scroll-mt-24 bg-surface-container-low py-24 lg:py-32"} id={"contact-quote"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>04 / {c.areaLabel}</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>Request an Estimate</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>Demo only: this form does not send or store your details.</p>
        </div>
        <div className={"bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-2"}>
          <div className={"p-8 sm:p-12"}>
            <form className={"space-y-6"} id={"quote-form"} onSubmit={handleSubmit}>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-name"}>Full Name</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"client-name"} placeholder={"Your name"} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-email"}>Email Address</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"client-email"} placeholder={"you@example.com"} required type={"email"} /> </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"vehicle-model"}>Vehicle Make &amp; Model</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"vehicle-model"} placeholder={c.vehiclePlaceholder} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"service-type"}>Requested Service</label> <select className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"service-type"}>
                  <option value={"Oil & Filter Service"}>Oil &amp; Filter Service</option>
                  <option value={"Brake Inspection"}>Brake Inspection or Repair</option>
                  <option value={"Diagnostics"}>Warning Light or Diagnostic</option>
                  <option value={"Seasonal Maintenance"}>Seasonal Maintenance / Other</option>
                </select> </div>
              </div>
              <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-notes"}>Notes &amp; Mileage</label> <textarea className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors resize-none"} id={"client-notes"} placeholder={"Share mileage, symptoms, or seasonal concerns like winter salt or cold starts..."} rows={3}></textarea> </div>
              <button className={"w-full py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-semibold tracking-wide hover:opacity-95 transition-opacity"} type={"submit"}>Preview Demo Request</button>
              <div role={"status"} className={submitted ? "p-4 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-body text-center" : "hidden p-4 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-body text-center"} id={"form-confirmation"}>Demo only — request not sent or stored.</div>
            </form>
          </div>
          <div className={"relative min-h-[360px] lg:min-h-full flex flex-col justify-end bg-surface-container-high"}>
            <BostonAreaMap shop={shop} className={"absolute inset-0 w-full h-full"} />
            <div className={"relative z-10 m-6 p-6 rounded-xl bg-surface/90 backdrop-blur-md shadow-sm"}>
              <span className={"font-label text-xs uppercase tracking-widest text-tertiary font-semibold block mb-1"}>Boston service area</span>
              <p className={"font-headline text-lg font-bold text-on-surface mb-1"}>{c.citiesA}</p>
              <p className={"font-body text-xs text-on-surface-variant"}>{c.citiesB} · nearby communities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
