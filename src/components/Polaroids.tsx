"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { site } from "@/config/site";
import { useMotion } from "@/lib/use-motion";
import TextReveal from "./TextReveal";

// Neighbouring cards drift at different rates as you scroll.
const lanes = [-18, -36, -54];

export default function Polaroids() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm) => {
    mm.add("(min-width: 768px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-pol]").forEach((el, i) => {
        gsap.to(el, {
          yPercent: lanes[i % 3],
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-coal px-6 py-24 md:h-[max(125vh,56vw)] md:py-0">
      <div className="mx-auto flex h-full max-w-3xl items-center justify-center">
        <TextReveal className="display text-center text-[clamp(3.2rem,9vw,8rem)]">Eyes on the site, day and night</TextReveal>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-5 md:absolute md:inset-0 md:mt-0 md:block">
        {site.polaroids.map((p) => (
          <div
            key={p.caption}
            data-pol
            className="md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)]"
            style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--w": `clamp(150px,${17 * p.s}vw,320px)`, "--r": `${p.r}deg` } as React.CSSProperties}
          >
            <figure className="rotate-[calc(var(--r)/3)] bg-ink p-2 pb-3 text-coal transition-transform duration-500 hover:rotate-0 md:rotate-[var(--r)] md:p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={p.img} alt="" fill sizes="(min-width: 768px) 320px, 50vw" className="object-cover" style={{ objectPosition: "focus" in p ? p.focus : undefined }} />
              </div>
              <figcaption className="mt-2.5 text-sm font-medium">{p.caption}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
