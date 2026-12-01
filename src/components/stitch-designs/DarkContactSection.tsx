"use client";
import { useState, type FormEvent } from "react";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
import BostonAreaMap from "./BostonAreaMap";

export default function DarkContactSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full scroll-mt-24 bg-surface-container-low py-20 lg:py-28"} id={"contact-quote"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col lg:flex-row gap-space-xl"}>
        <div className={"w-full lg:w-5/12 flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container shadow-md"}>
          <div className={"flex flex-col gap-space-xs"}>
            <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>04 / Service Area</span>
            <h3 className={"font-headline-sm text-headline-sm text-on-surface"}>{c.areaLabel}</h3>
          </div>
          <BostonAreaMap shop={shop} className={"w-full h-72 lg:h-80 rounded-xl shadow-sm"} />
          <div className={"flex flex-col gap-space-sm"}>
            <div className={"flex items-center gap-space-sm text-on-surface"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>location_on</span> <span className={"font-title-md text-title-md"}>{c.cityState}</span> </div>
            <div className={"flex items-center gap-space-sm text-secondary"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>directions_car</span> <span className={"font-body-md text-body-md"}>Cambridge · Somerville · Brookline</span> </div>
            <div className={"flex items-center gap-space-sm text-secondary"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>ac_unit</span> <span className={"font-body-md text-body-md"}>Road salt · potholes · cold starts</span> </div>
          </div>
        </div>
        <div className={"w-full lg:w-7/12 flex flex-col gap-space-lg p-space-lg lg:p-space-xl rounded-xl bg-surface-container shadow-md"}>
          <div className={"flex flex-col gap-space-xs"}>
            <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>Reserve Your Bay</span>
            <h2 className={"font-headline-md text-headline-md text-on-surface"}>Request an Estimate</h2>
            <p className={"font-body-md text-body-md text-secondary"}>Demo only: this form does not send or store your details.</p>
          </div>
          <form className={"flex flex-col gap-space-md"} id={"quote-form"} onSubmit={handleSubmit}>
            <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"client-name"}>Name</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"client-name"} placeholder={"Your name"} required type={"text"} /> </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"client-email"}>Email</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"client-email"} placeholder={"you@example.com"} required type={"email"} /> </div>
            </div>
            <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"vehicle-model"}>Vehicle Make / Model</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"vehicle-model"} placeholder={c.vehiclePlaceholder} required type={"text"} /> </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"service-needed"}>Service Needed</label> <select className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"service-needed"}>
                <option value={"oil"}>Oil &amp; Filter Service</option>
                <option value={"brakes"}>Brake Inspection or Repair</option>
                <option value={"tuneup"}>Warning Light or Diagnostic</option>
                <option value={"other"}>Seasonal Maintenance / Other</option>
              </select> </div>
            </div>
            <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm"}> <button className={"inline-flex items-center justify-center gap-space-sm px-8 py-3.5 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-lg text-label-lg transition-colors shadow-lg"} type={"submit"}> <span>Preview Demo Request</span> <span className={"material-symbols-outlined text-[18px]"}>send</span> </button> <span role={"status"} className={submitted ? "font-label-lg text-label-lg text-primary" : "hidden font-label-lg text-label-lg text-primary"} id={"form-feedback"}>Demo only — request not sent or stored.</span> </div>
          </form>
        </div>
      </div>
    </section>
  );
}
