import { site } from "@/lib/site";

export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-xl lg:hidden">
      <div className="flex gap-2.5">
        <a
          href={site.phoneHref}
          className="flex-1 rounded-full border border-border py-3 text-center text-sm font-medium"
        >
          Call
        </a>
        <a
          href="#book"
          className="flex-[1.6] rounded-full bg-primary py-3 text-center text-sm font-semibold text-white glow-primary"
        >
          Book Service
        </a>
      </div>
    </div>
  );
}