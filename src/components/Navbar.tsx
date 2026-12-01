"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { defaultShop, type ShopConfig } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

const homeLinks = [
  {
    href: "/shop/european",
    label: "European specialist",
    description: "German & European auto care concept.",
    number: "01",
  },
  {
    href: "/shop/trust",
    label: "Family trust shop",
    description: "Everyday makes, photo-documented estimates.",
    number: "02",
  },
  {
    href: "/shop/performance",
    label: "Performance shop",
    description: "Documented builds, dyno-verified results.",
    number: "03",
  },
  {
    href: "/stitch/light",
    label: "Light mode",
    description: "Bright precision-workshop design.",
    number: "02",
  },
  {
    href: "/stitch/dark",
    label: "Dark mode",
    description: "Dark telemetry-inspired design.",
    number: "03",
  },
  {
    href: "/stitch/editorial",
    label: "Editorial split",
    description: "Editorial photography and split layouts.",
    number: "04",
  },
  {
    href: "/stitch/centered",
    label: "Centered atelier",
    description: "A centered, refined atelier experience.",
    number: "05",
  },
];

export default function Navbar({
  demo = false,
  shop = defaultShop,
}: {
  demo?: boolean;
  shop?: ShopConfig;
}) {
  const [open, setOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const homeMenuRef = useRef<HTMLDivElement>(null);
  const sectionLinks = [
    { href: "#services", label: "Services" },
    { href: "#why", label: "About" },
    {
      href: demo ? "#local-roads" : "#promotions",
      label: demo ? "Local driving" : "Promotions",
    },
    { href: "#contact-quote", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!homeOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !homeMenuRef.current?.contains(event.target)
      ) {
        setHomeOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHomeOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [homeOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm font-black text-white glow-primary">
            {shop.shortName.charAt(0)}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">{shop.name}</span>
            <span className="hidden whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
              {shop.serviceArea}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          <div className="relative" ref={homeMenuRef}>
            <button
              type="button"
              aria-expanded={homeOpen}
              aria-haspopup="true"
              aria-controls="home-variations-menu"
              onClick={() => setHomeOpen((value) => !value)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm transition-colors ${
                homeOpen
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Home
              <svg
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  homeOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 16 16"
                fill="none"
              >
                <path d="m3.5 6 4.5 4 4.5-4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {homeOpen && (
              <div
                id="home-variations-menu"
                className="home-mega-menu absolute left-1/2 top-full z-50 mt-4 w-[min(88vw,42rem)] -translate-x-1/2 rounded-2xl border border-border bg-background/95 p-3 shadow-2xl backdrop-blur-2xl"
              >
                <div className="grid gap-1 sm:grid-cols-2">
                  {homeLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setHomeOpen(false)}
                      className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                    >
                      <span className="mt-0.5 text-[10px] font-semibold tracking-widest text-primary">
                        {item.number}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-foreground">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <span className="ml-auto text-sm text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                        &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-2 border-t border-border/70 px-3 pt-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Select a landing page concept
                </div>
              </div>
            )}
          </div>
          {sectionLinks.map((l) => (
            <a
              key={l.href}
              href={!demo && l.label === "Contact" ? "#book" : l.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <ThemeToggle />
          <a
            href={demo ? "#contact-quote" : "#book"}
            className="shrink-0 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] glow-primary"
          >
            Request Estimate
          </a>
        </div>

        <a
          href={demo ? "#contact-quote" : "#book"}
          className="hidden shrink-0 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] glow-primary lg:inline-flex xl:hidden"
        >
          Request Estimate
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border xl:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 px-5 pb-6 pt-2 backdrop-blur-xl xl:hidden">
          <div className="pb-2 pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Home · Landing page concepts
          </div>
          <div className="flex flex-col">
            {homeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
            {sectionLinks.map((l) => (
              <a
                key={l.href}
                href={!demo && l.label === "Contact" ? "#book" : l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm text-muted-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-full border border-border px-4 py-2">
              <span className="text-sm text-muted-foreground">Appearance</span>
              <ThemeToggle className="border-0" />
            </div>
            <a
              href={demo ? "#contact-quote" : "#book"}
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white glow-primary lg:hidden"
            >
              Request Estimate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}