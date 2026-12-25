"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { site } from "@/config/site";
import { useMotion } from "@/lib/use-motion";

/** On desktop the section sticks while the Protect / Patrol / Respond panels slide over each other. */
export default function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  const { whatWeDo } = site;

  useMotion(root, (mm) => {
    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4 },
      });
      gsap.utils.toArray<HTMLElement>("[data-wwd-panel]").forEach((panel, i) => {
        if (i > 0) tl.fromTo(panel, { xPercent: 101 }, { xPercent: 0, ease: "none", duration: 1 });
      });
      tl.to({}, { duration: 0.35 });
    });
  });

  return (
    <section ref={root} className="bg-ink text-coal md:h-[260vh] motion-reduce:md:h-auto">
      <div className="grid overflow-hidden md:sticky md:top-0 md:h-screen md:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-20 md:col-span-5 md:px-10">
          <h2 className="display text-[clamp(2.4rem,4.2vw,4rem)] text-balance">{whatWeDo.heading}</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-coal/75 md:text-lg">{whatWeDo.text}</p>
        </div>

        <div className="relative md:col-span-7 md:h-full">
          {whatWeDo.panels.map((p, i) => (
            <div
              key={p.word}
              data-wwd-panel
              className="flex flex-col gap-6 overflow-hidden px-6 py-10 md:absolute md:inset-y-0 md:right-0 md:justify-center md:p-10"
              style={{ backgroundColor: p.bg, left: `${i * 1.25}rem` }}
            >
              <p className="display text-[clamp(4rem,11vw,10rem)]">{p.word}</p>
              <div className="relative aspect-[16/10] w-full max-w-2xl overflow-hidden md:aspect-auto md:h-[46vh]">
                <Image src={p.img} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
