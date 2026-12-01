export default function EditorialFooter() {
  return (
<footer className={"w-full bg-surface-container-low py-16"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"}>
          <div className={"md:col-span-2"}>
            <span className={"font-headline text-lg font-bold text-on-surface block mb-4"}>Kraftwerk Motorsport</span>
            <p className={"text-sm text-on-surface-variant max-w-sm leading-relaxed"}>Precision German automotive engineering, bespoke maintenance, and concours-level restoration for discerning collectors and drivers.</p>
          </div>
          <div>
            <h4 className={"font-label text-xs uppercase tracking-widest text-on-surface font-semibold mb-4"}>Navigation</h4>
            <ul className={"space-y-3 text-sm"}>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"services"} href={"#"}>Services</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"about"} href={"#"}>About</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"reviews"} href={"#"}>Reviews</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"contact"} href={"#"}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className={"font-label text-xs uppercase tracking-widest text-on-surface font-semibold mb-4"}>Atelier</h4>
            <ul className={"space-y-3 text-sm text-on-surface-variant"}>
              <li>740 Motorsport Way</li>
              <li>Stuttgart • Munich • Beverly Hills</li>
              <li>Mon–Fri: 8:00 AM – 6:00 PM</li>
            </ul>
          </div>
        </div>
        <div className={"pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant font-label"}><span>© 2025 Kraftwerk Motorsport. All rights reserved.</span><span>Precision • Heritage • Performance</span></div>
      </div>
    </footer>
  );
}
