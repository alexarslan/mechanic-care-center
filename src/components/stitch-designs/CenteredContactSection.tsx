"use client";
import { useState, type FormEvent } from "react";

export default function CenteredContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full bg-surface-container-low py-24 lg:py-32"} id={"contact-quote"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>04 / Concierge</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>Schedule Your Appointment</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>Demo only: this form does not send or store your details.</p>
        </div>
        <div className={"bg-surface-container-lowest rounded-xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-2"}>
          <div className={"p-8 sm:p-12"}>
            <form className={"space-y-6"} id={"quote-form"} onSubmit={handleSubmit}>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-name"}>Full Name</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"client-name"} placeholder={"Alexander Sterling"} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-email"}>Email Address</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"client-email"} placeholder={"alex@sterling.co"} required type={"email"} /> </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6"}>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"vehicle-model"}>Vehicle Make &amp; Model</label> <input className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"vehicle-model"} placeholder={"2022 Porsche 911 Carrera GTS"} required type={"text"} /> </div>
                <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"service-type"}>Requested Service</label> <select className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors"} id={"service-type"}>
                  <option value={"Oil Change"}>Oil Change (From $295)</option>
                  <option value={"Brake Job"}>Brake Job (From $850)</option>
                  <option value={"Tune-Up"}>Tune-Up &amp; Diagnostics (From $640)</option>
                  <option value={"Bespoke Consultation"}>Bespoke Consultation</option>
                </select> </div>
              </div>
              <div> <label className={"block font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2"} htmlFor={"client-notes"}>Notes &amp; Mileage</label> <textarea className={"w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body text-sm focus:outline-none focus:bg-surface-container-lowest transition-colors resize-none"} id={"client-notes"} placeholder={"Share current mileage, any specific symptoms, or preferred appointment dates..."} rows={3}></textarea> </div>
              <button className={"w-full py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-body text-sm font-semibold tracking-wide hover:opacity-95 transition-opacity"} type={"submit"}>Preview Demo Request</button>
              <div role={"status"} className={submitted ? "p-4 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-body text-center" : "hidden p-4 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-body text-center"} id={"form-confirmation"}>Demo only — request not sent or stored.</div>
            </form>
          </div>
          <div className={"relative min-h-[360px] lg:min-h-full flex flex-col justify-end bg-surface-container-high"}>
            <div className={"absolute inset-0 w-full h-full bg-cover bg-center"} data-location={"740 Motorsport Way, Beverly Hills, CA"} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2_L5AbzThOKBpsefMzGxqexibw5gsEB9HXTZslopVCp3NBjDL2SpZMFWRqVL_VyLFN9p7hXudb8Wj_KUW1dPwmuDy3_0WanN9bTnpuvDMB5GAKIAA1ieLnehiddci7QaHlSIC2aMZ_8TAbZdvcAL_jn8mq9-uJU2w0rruSLPTqVZefjIfsNppKkHmtmMRM7id9uNuYvDTVagjrztFhYw3nmuhB8dwiMVoOuMJqx-c')"}}></div>
            <div className={"relative z-10 m-6 p-6 rounded-xl bg-surface/90 backdrop-blur-md shadow-sm"}>
              <span className={"font-label text-xs uppercase tracking-widest text-tertiary font-semibold block mb-1"}>Beverly Hills Atelier</span>
              <p className={"font-headline text-lg font-bold text-on-surface mb-1"}>740 Motorsport Way</p>
              <p className={"font-body text-xs text-on-surface-variant"}>Mon–Fri: 8:00 AM – 6:00 PM • By Appointment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
