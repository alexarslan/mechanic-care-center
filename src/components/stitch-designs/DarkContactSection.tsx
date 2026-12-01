"use client";
import { useState, type FormEvent } from "react";

export default function DarkContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full bg-surface-container-low py-20 lg:py-28"} id={"contact-quote"}>
      <div className={"max-w-[1440px] mx-auto px-margin flex flex-col lg:flex-row gap-space-xl"}>
        <div className={"w-full lg:w-5/12 flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container shadow-md"}>
          <div className={"flex flex-col gap-space-xs"}>
            <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>04 / Workshop Location</span>
            <h3 className={"font-headline-sm text-headline-sm text-on-surface"}>Visit Kraftwerk Motorsport</h3>
          </div>
          <div className={"w-full h-72 lg:h-80 rounded-xl bg-cover bg-center shadow-sm"} data-location={"740 Motorsport Way, Suite B"} style={{"backgroundImage": "url('https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg')"}}></div>
          <div className={"flex flex-col gap-space-sm"}>
            <div className={"flex items-center gap-space-sm text-on-surface"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>location_on</span> <span className={"font-title-md text-title-md"}>740 Motorsport Way, Suite B</span> </div>
            <div className={"flex items-center gap-space-sm text-secondary"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>call</span> <span className={"font-body-md text-body-md"}>(555) 890-4911 • Direct Service Desk</span> </div>
            <div className={"flex items-center gap-space-sm text-secondary"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>schedule</span> <span className={"font-body-md text-body-md"}>Mon – Fri: 08:00 – 18:00 • Sat: By Appointment</span> </div>
          </div>
        </div>
        <div className={"w-full lg:w-7/12 flex flex-col gap-space-lg p-space-lg lg:p-space-xl rounded-xl bg-surface-container shadow-md"}>
          <div className={"flex flex-col gap-space-xs"}>
            <span className={"font-label-sm text-label-sm uppercase text-primary tracking-widest"}>Reserve Your Bay</span>
            <h2 className={"font-headline-md text-headline-md text-on-surface"}>Get a Quote / Contact Us</h2>
            <p className={"font-body-md text-body-md text-secondary"}>Demo only: this form does not send or store your details.</p>
          </div>
          <form className={"flex flex-col gap-space-md"} id={"quote-form"} onSubmit={handleSubmit}>
            <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"client-name"}>Name</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"client-name"} placeholder={"Alex Mercer"} required type={"text"} /> </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"client-email"}>Email</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"client-email"} placeholder={"alex@example.com"} required type={"email"} /> </div>
            </div>
            <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"vehicle-model"}>Vehicle Make / Model</label> <input className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-secondary/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"vehicle-model"} placeholder={"e.g., 2023 Porsche 911 GT3"} required type={"text"} /> </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"service-needed"}>Service Needed</label> <select className={"w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body-md text-body-md"} id={"service-needed"}>
                <option value={"oil"}>Synthetic Performance Oil &amp; Filter</option>
                <option value={"brakes"}>Carbon-Ceramic &amp; Steel Rotor Service</option>
                <option value={"tuneup"}>Factory Diagnostics &amp; Performance Calibration</option>
                <option value={"other"}>Track Prep / Custom Consultation</option>
              </select> </div>
            </div>
            <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm"}> <button className={"inline-flex items-center justify-center gap-space-sm px-8 py-3.5 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-lg text-label-lg transition-colors shadow-lg"} type={"submit"}> <span>Preview Demo Request</span> <span className={"material-symbols-outlined text-[18px]"}>send</span> </button> <span role={"status"} className={submitted ? "font-label-lg text-label-lg text-primary" : "hidden font-label-lg text-label-lg text-primary"} id={"form-feedback"}>Demo only — request not sent or stored.</span> </div>
          </form>
        </div>
      </div>
    </section>
  );
}
