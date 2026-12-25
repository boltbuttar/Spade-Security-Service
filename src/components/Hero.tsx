"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { site } from "@/config/site";
import { useMotion } from "@/lib/use-motion";
import { SECURITY, SPADE } from "./Logo";

// Phones: SPADE above SECURITY, both full width. Larger screens: one slim line.
const layouts = {
  stacked: {
    id: "hero-cut-stacked",
    w: SPADE.w,
    h: SPADE.h + 120 + (SECURITY.h * SPADE.w) / SECURITY.w,
    security: `translate(0 ${SPADE.h + 120}) scale(${SPADE.w / SECURITY.w})`,
  },
  line: {
    id: "hero-cut-line",
    w: SPADE.w + 300 + (SECURITY.w * SPADE.h) / SECURITY.h,
    h: SPADE.h,
    security: `translate(${SPADE.w + 300} 0) scale(${SPADE.h / SECURITY.h})`,
  },
};

/** White band with the logo lettering cut out of it, so the video plays through the letters. */
function Knockout({ layout, className }: { layout: keyof typeof layouts; className: string }) {
  const { id, w, h, security } = layouts[layout];
  // Overlap the surrounding white strips slightly so no hairline shows between them.
  const bleed = { x: -12, y: -12, width: w + 24, height: h + 24 };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`w-full overflow-visible ${className}`} aria-hidden>
      <mask id={id} maskUnits="userSpaceOnUse" {...bleed}>
        <rect {...bleed} fill="#fff" />
        <path d={SPADE.d} fillRule="evenodd" />
        <path d={SECURITY.d} fillRule="evenodd" transform={security} />
      </mask>
      <rect {...bleed} fill="#f6f7fa" mask={`url(#${id})`} />
    </svg>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Only play while the hero is on screen, and never for people who prefer reduced motion or save data.
  useEffect(() => {
    const el = video.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, []);

  useMotion(root, () => {
    const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to("[data-band]", { yPercent: -100, ease: "none", scrollTrigger: st });
    gsap.fromTo("[data-scene]", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: st });
  });

  return (
    <section ref={root} className="relative h-[150svh]">
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden bg-coal">
        <div data-scene className="absolute inset-0">
          <Image src={site.heroPoster} alt="" fill preload unoptimized className="object-cover" />
          <video
            ref={video}
            src={site.heroVideo}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-7 px-4 pb-8 md:flex-row md:items-end md:justify-between md:px-7 md:pb-10">
          <div>
            <h1 className="display text-[clamp(2.6rem,6vw,5.5rem)] text-balance">
              Unarmed security,
              <br />
              24/7/365
            </h1>
            <p className="mt-4 max-w-md text-base text-ink/85 md:text-lg">
              Guards for homes, events, construction sites, retail, commercial buildings and institutions.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/services" className="btn bg-ink text-coal hover:bg-steel">
              Request security
            </Link>
            <Link href="/careers" className="btn border border-ink/60 bg-coal/40 text-ink hover:bg-ink hover:text-coal">
              Apply as a guard
            </Link>
          </div>
        </div>

        <div data-band className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <div className="h-[76px] bg-ink md:h-[86px]" />
          <div className="-mt-px flex items-stretch">
            <div className="w-4 shrink-0 bg-ink md:w-7" />
            <div className="min-w-0 flex-1">
              <Knockout layout="stacked" className="block md:hidden" />
              <Knockout layout="line" className="hidden md:block" />
            </div>
            <div className="w-4 shrink-0 bg-ink md:w-7" />
          </div>
          <div className="-mt-px h-4 bg-ink md:h-5" />
        </div>
      </div>
    </section>
  );
}
