"use client";
import { useRef } from "react";
import gsap from "gsap";
import { site } from "@/config/site";
import { useMotion } from "@/lib/use-motion";

export default function Why() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.utils.toArray<HTMLElement>("[data-val]").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0.2 },
        { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 55%", scrub: true } }
      );
    });
  });

  return (
    <section id="about" ref={root} className="bg-coal-2 px-6 py-24 md:px-12 md:py-36">
      <div className="mb-16 grid gap-10 md:mb-24 md:grid-cols-2">
        <h2 className="display text-[clamp(3.5rem,9vw,8rem)]">
          {site.values.map((v) => (
            <span key={v} data-val className="block">
              {v}
            </span>
          ))}
        </h2>
        <div className="space-y-5 self-end text-lg leading-relaxed text-ink/80 md:max-w-md">
          <p>
            All our guards are unarmed. The work is about being seen, paying attention and dealing with problems calmly
            before they grow.
          </p>
          <p>
            We cover private homes and family occasions, businesses and buildings, and institutions such as hospitals and
            schools, at any hour of any day of the year.
          </p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px bg-ink/15 md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end bg-coal-2 py-8 pr-4 even:pl-5 md:pl-6 md:first:pl-0">
            <dt className="mt-2 text-base text-ink/70">{s.label}</dt>
            <dd className="display text-6xl md:text-7xl">
              {s.value}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
