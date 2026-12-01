"use client";
import { useState, type FormEvent } from "react";

export default function EditorialContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full bg-surface-container-low py-24 lg:py-32"} id={"contact-quote"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"}>
          <div className={"lg:col-span-7 bg-surface-container-lowest p-8 sm:p-12 rounded-xl shadow-md"}>
            <span className={"font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3"}>04 / Concierge Booking</span>
            <h2 className={"font-headline text-3xl font-bold text-on-surface mb-3"}>Request a Service Quote</h2>
            <p className={"font-body text-sm text-on-surface-variant mb-8"}>Demo only: this form does not send or store your details.</p>
            <form className={"space-y-6"} id={"quote-form"} onSubmit={handleSubmit}>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-wider text-on-surface-variant font-semibold mb-2"} htmlFor={"owner-name"}>Full Name</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"owner-name"} placeholder={"e.g. Alexander Lindqvist"} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-wider text-on-surface-variant font-semibold mb-2"} htmlFor={"owner-email"}>Email Address</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"owner-email"} placeholder={"alex@domain.com"} required type={"email"} /> </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-wider text-on-surface-variant font-semibold mb-2"} htmlFor={"vehicle-model"}>Year, Make &amp; Model</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"vehicle-model"} placeholder={"e.g. 2022 Porsche 911 GT3"} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-wider text-on-surface-variant font-semibold mb-2"} htmlFor={"service-type"}>Primary Service</label> <select className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"service-type"}>
                  <option value={"oil"}>Synthetic Oil &amp; Filter Service</option>
                  <option value={"brakes"}>Carbon-Ceramic / Steel Brake Service</option>
                  <option value={"tuneup"}>Factory Diagnostics &amp; Tune-Up</option>
                  <option value={"other"}>Bespoke / Pre-Purchase Inspection</option>
                </select> </div>
              </div>
              <div> <label className={"block font-label text-xs uppercase tracking-wider text-on-surface-variant font-semibold mb-2"} htmlFor={"service-notes"}>Notes or Symptoms</label> <textarea className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors resize-none"} id={"service-notes"} placeholder={"Tell us about your mileage, upcoming track days, or specific concerns..."} rows={4}></textarea> </div>
              <div className={"flex items-center justify-between gap-4 pt-2"}> <button className={"px-8 py-3.5 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-medium shadow-md hover:opacity-95 transition-opacity"} type={"submit"}>Preview Demo Request</button> <span role={"status"} className={submitted ? "font-body text-sm text-primary font-medium" : "hidden font-body text-sm text-primary font-medium"} id={"form-feedback"}>Demo only — request not sent or stored.</span> </div>
            </form>
          </div>
          <div className={"lg:col-span-5 flex flex-col gap-8"}>
            <div className={"bg-surface-container-lowest p-8 rounded-xl shadow-md"}>
              <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>Workshop Location</span>
              <h3 className={"font-headline text-2xl font-bold text-on-surface mb-6"}>Beverly Hills Atelier</h3>
              <div className={"w-full h-56 bg-cover bg-center rounded-lg mb-6 shadow-sm"} data-location={"740 Motorsport Way, Beverly Hills, CA"} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2_L5AbzThOKBpsefMzGxqexibw5gsEB9HXTZslopVCp3NBjDL2SpZMFWRqVL_VyLFN9p7hXudb8Wj_KUW1dPwmuDy3_0WanN9bTnpuvDMB5GAKIAA1ieLnehiddci7QaHlSIC2aMZ_8TAbZdvcAL_jn8mq9-uJU2w0rruSLPTqVZefjIfsNppKkHmtmMRM7id9uNuYvDTVagjrztFhYw3nmuhB8dwiMVoOuMJqx-c')"}}></div>
              <div className={"space-y-4 text-sm text-on-surface-variant"}>
                <div className={"flex items-start gap-3"}> <span className={"material-symbols-outlined text-primary text-[20px] shrink-0"}>location_on</span> <span>740 Motorsport Way, Beverly Hills, CA 90210</span> </div>
                <div className={"flex items-start gap-3"}> <span className={"material-symbols-outlined text-primary text-[20px] shrink-0"}>call</span> <span>(310) 555-0194</span> </div>
                <div className={"flex items-start gap-3"}> <span className={"material-symbols-outlined text-primary text-[20px] shrink-0"}>schedule</span> <span>Monday – Friday: 8:00 AM – 6:00 PM<br />Saturday: By Private Appointment</span> </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
