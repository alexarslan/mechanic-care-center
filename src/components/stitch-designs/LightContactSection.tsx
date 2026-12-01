"use client";
import { useState, type FormEvent } from "react";

export default function LightContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };
  return (
<section className={"w-full bg-surface-container-low py-space-xl"} id={"contact-quote"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col lg:flex-row gap-space-xl"}>
          <div className={"w-full lg:w-5/12 flex flex-col justify-between bg-surface-container-lowest rounded-xl p-space-lg shadow-sm"}>
            <div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>04 / Visit the Workshop</p>
              <h2 className={"font-headline-md text-headline-md text-on-surface mb-space-md"}>Kraftwerk Motorsport</h2>
              <div className={"w-full h-64 bg-cover bg-center rounded-xl mb-space-lg"} data-location={"Stuttgart District, CA 90210"} style={{"backgroundImage": "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpo9ipOKe9ARKqtXXY5WhNsiMRTXOxo4Vb_ch7IK5PlfK7T6jz1rIOjXq7J_zDDdovxujDlvW46dVlR2KW6lXT4SkCWoIl7ylS3xpp6atz8OgSdyOyaTOUdxNxegMvadU5HFp5Qwx15pVAsT52AmsITTYhvwXYOZPL_hlHmfeGbzIePnhX2pqZH8-DUZEErb7CvS5fbF24-8RcrRww9PVNbVA9586nVvyEbXDi5bb5')"}}></div>
            </div>
            <div className={"flex flex-col gap-space-md"}>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>location_on</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>742 Autobahn Way, Suite 100</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Stuttgart District, CA 90210</p>
                </div>
              </div>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>call</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>(310) 555-0194</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Direct Service Desk</p>
                </div>
              </div>
              <div className={"flex items-start gap-space-sm"}>
                <span className={"material-symbols-outlined text-primary"}>schedule</span>
                <div>
                  <p className={"font-label-lg text-label-lg text-on-surface"}>Mon – Fri: 7:30 AM – 6:00 PM</p>
                  <p className={"font-body-sm text-body-sm text-on-surface-variant"}>Sat: 9:00 AM – 2:00 PM • Sun: Closed</p>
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
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"clientName"}>Name</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"clientName"} placeholder={"Alex Mercer"} required type={"text"} /> </div>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"clientEmail"}>Email</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"clientEmail"} placeholder={"alex@example.com"} required type={"email"} /> </div>
              </div>
              <div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"vehicleModel"}>Vehicle Make / Model</label> <input className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"vehicleModel"} placeholder={"2023 Porsche 911 Carrera S"} required type={"text"} /> </div>
                <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"serviceNeeded"}>Service Needed</label> <select className={"h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none"} id={"serviceNeeded"}>
                  <option value={"oil"}>Oil Change &amp; Multi-Point Inspection</option>
                  <option value={"brakes"}>Carbon-Ceramic / Steel Brake Service</option>
                  <option value={"tuneup"}>Factory Diagnostics &amp; Tune-Up</option>
                  <option value={"other"}>Other / Track Prep</option>
                </select> </div>
              </div>
              <div className={"flex flex-col gap-space-xs"}> <label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"notes"}>Additional Notes (Optional)</label> <textarea className={"p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none resize-none"} id={"notes"} placeholder={"Current mileage, symptoms, or preferred drop-off date..."} rows={3}></textarea> </div>
              <div className={"flex items-center justify-between pt-space-sm"}> <button className={"bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-lg text-label-lg px-space-xl py-space-md rounded-full shadow-sm transition-all"} type={"submit"}>Preview Demo Request</button> <span role={"status"} className={submitted ? "font-label-lg text-label-lg text-primary" : "font-label-lg text-label-lg text-primary hidden"} id={"formStatus"}>Demo only — request not sent or stored.</span> </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
