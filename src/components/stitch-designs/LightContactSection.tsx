"use client";
import { useState, type FormEvent } from "react";
import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
import BostonAreaMap from "./BostonAreaMap";

export default function LightContactSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full scroll-mt-24 bg-surface-container-low py-space-xl"} id={"contact-quote"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col lg:flex-row gap-space-xl"}>
          <div className={"w-full lg:w-5/12 flex flex-col justify-between bg-surface-container-lowest rounded-xl p-space-lg shadow-sm"}>
            <div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>04 / Service Area</p>
              <h2 className={"font-headline-md text-headline-md text-on-surface mb-space-md"}>{c.areaLabel}</h2>
              <BostonAreaMap shop={shop} className={"w-full h-64 rounded-xl mb-space-lg"} />
            </div>
            <div className={"flex flex-col gap-space-md"}>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>location_on</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>{c.cityState}</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Serving nearby {c.areaShort} communities</p>
                </div>
              </div>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>call</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>{c.citiesA}</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>{c.citiesB}</p>
                </div>
              </div>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>schedule</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>Local driving conditions</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Road salt · potholes · cold starts</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"w-full lg:w-7/12 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm"}>
            <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>Request Estimate</p>
            <h2 className={"font-headline-md text-headline-md text-on-surface mb-space-md"}>Get a Quote / Contact Us</h2>
            <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>Demo only: this form does not send or store your details.</p>
            <form className={"flex flex-col gap-space-md"} id={"quoteForm"} onSubmit={handleSubmit}>
              <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"clientName"}>Name</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"clientName"} placeholder={"Your name"} required type={"text"} /> </div>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"clientEmail"}>Email</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"clientEmail"} placeholder={"you@example.com"} required type={"email"} /> </div>
              </div>
              <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"vehicleModel"}>Vehicle Make / Model</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"vehicleModel"} placeholder={c.vehiclePlaceholder} required type={"text"} /> </div>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"serviceNeeded"}>Service Needed</label> <select className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"serviceNeeded"}>
                  <option value={"oil"}>Oil &amp; Filter Service</option>
                  <option value={"brakes"}>Brake Inspection or Repair</option>
                  <option value={"tuneup"}>Warning Light or Diagnostic</option>
                  <option value={"other"}>Seasonal Maintenance / Other</option>
                </select> </div>
              </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"notes"}>Additional Notes (Optional)</label> <textarea className={"p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none resize-none"} id={"notes"} placeholder={"Mileage, symptoms, or Boston-area driving conditions..."} rows={3}></textarea> </div>
              <div className={"flex items-center justify-between pt-space-sm"}> <button className={"bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-lg text-label-lg px-space-xl py-space-md rounded-full shadow-sm transition-all"} type={"submit"}>Preview Demo Request</button> <span role={"status"} className={submitted ? "font-label-lg text-label-lg text-primary" : "font-label-lg text-label-lg text-primary hidden"} id={"formStatus"}>Demo only — request not sent or stored.</span> </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
