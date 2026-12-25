"use client";
import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import TextReveal from "./TextReveal";

gsap.registerPlugin(Draggable, InertiaPlugin);

const spots = [
  { x: 6, y: 10, r: -10 },
  { x: 72, y: 7, r: 8 },
  { x: 10, y: 74, r: 6 },
  { x: 74, y: 72, r: -7 },
  { x: 42, y: 82, r: 12 },
];

/** Call to action with badges you can throw around with a mouse. On touch they stay put so scrolling is never blocked. */
export default function StickerCTA() {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(hover: hover) and (pointer: fine)", () => {
        const items = Draggable.create("[data-sticker]", {
          bounds: wrap.current!,
          inertia: true,
          onPress() {
            gsap.to(this.target, { scale: 1.12, duration: 0.15 });
          },
          onRelease() {
            gsap.to(this.target, { scale: 1, duration: 0.25, ease: "power3.out" });
          },
        });
        return () => items.forEach((d) => d.kill());
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative flex min-h-[90svh] items-center justify-center overflow-hidden bg-coal px-6 py-40">
      <div ref={wrap} aria-hidden className="absolute inset-0">
        {site.stickers.map((s, i) => (
          <div
            key={s}
            data-sticker
            className="font-display absolute flex h-20 w-20 select-none items-center justify-center rounded-full bg-steel text-center text-base font-extrabold uppercase text-coal md:h-32 md:w-32 md:text-2xl"
            style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%`, transform: `rotate(${spots[i].r}deg)` }}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="pointer-events-none relative text-center">
        <TextReveal className="display mx-auto max-w-[14ch] text-[clamp(3rem,9vw,8rem)]">Got something worth protecting?</TextReveal>
        <Link href="/services" className="btn pointer-events-auto mt-10 bg-ink text-coal hover:bg-steel">
          Choose a service
        </Link>
      </div>
    </section>
  );
}
