"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import CharLabel from "./CharLabel";
import { SpadeMark } from "./Logo";

const cell = "font-display flex items-center px-4 text-base font-bold uppercase tracking-[0.03em] transition-colors";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide the bar while scrolling down, bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-7 md:pt-6">
      <div
        className={`relative z-10 flex items-stretch justify-between gap-3 text-coal transition-transform duration-300 focus-within:translate-y-0 ${
          hidden && !open ? "-translate-y-[200%]" : ""
        }`}
      >
        <nav aria-label="Main" className="pointer-events-auto flex h-11 items-stretch border border-coal bg-ink">
          <Link
            href="/"
            onClick={close}
            aria-label={`${site.name}, home`}
            className="flex w-12 shrink-0 items-center justify-center bg-coal text-ink transition-colors hover:bg-coal-2"
          >
            <SpadeMark className="h-8" />
          </Link>
          <div className="hidden items-stretch md:flex">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href} className={`${cell} border-l border-coal hover:bg-coal hover:text-ink`}>
                <CharLabel text={n.label} />
              </Link>
            ))}
          </div>
        </nav>

        <div className="pointer-events-auto hidden h-11 items-stretch border border-coal bg-ink md:flex">
          <span className="hidden items-center px-5 text-sm font-medium lg:flex">{site.tagline}</span>
          <Link href="/#contact" className={`${cell} bg-coal text-ink hover:bg-steel hover:text-coal`}>
            <CharLabel text="Request security" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="font-display pointer-events-auto flex h-11 items-center border border-coal bg-ink px-5 text-base font-bold uppercase tracking-[0.03em] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`pointer-events-auto fixed inset-0 flex flex-col justify-between overflow-y-auto bg-coal px-6 pb-8 pt-28 text-ink transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(.7,0,.2,1)] md:hidden ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} className="display border-b border-ink/15 py-4 text-5xl">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 flex flex-col gap-4">
          <Link href="/#contact" onClick={close} className="btn bg-ink text-coal">
            Request security
          </Link>
          {site.phone && (
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="text-center text-lg">
              {site.phone}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
