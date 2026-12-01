import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function EditorialFooter({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<footer className={"w-full bg-surface-container-low py-16"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"}>
          <div className={"md:col-span-2"}>
            <span className={"font-headline text-lg font-bold text-on-surface block mb-4"}>{c.name}</span>
            <p className={"text-sm text-on-surface-variant max-w-sm leading-relaxed"}>{c.intro}</p>
          </div>
          <div>
            <h4 className={"font-label text-xs uppercase tracking-widest text-on-surface font-semibold mb-4"}>Navigation</h4>
            <ul className={"space-y-3 text-sm"}>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"services"} href={"#services"}>Services</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"about"} href={"#why"}>Local approach</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"reviews"} href={"#local-roads"}>Boston roads</a></li>
              <li><a className={"text-on-surface-variant hover:text-on-surface transition-colors"} data-path={"contact"} href={"#contact-quote"}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className={"font-label text-xs uppercase tracking-widest text-on-surface font-semibold mb-4"}>Service Area</h4>
            <ul className={"space-y-3 text-sm text-on-surface-variant"}>
              <li>{c.cityState}</li>
              <li>Cambridge · Somerville · Brookline</li>
              <li>Newton · Quincy · nearby communities</li>
            </ul>
          </div>
        </div>
        <div className={"pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant font-label"}><span>© {shop.year} {c.name}. All rights reserved.</span><span>Boston • New England • German Auto Care</span></div>
      </div>
    </footer>
  );
}
