"use client";
import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useMotion } from "@/lib/use-motion";

gsap.registerPlugin(SplitText);

/** Splits a heading into masked lines that rise in as it enters the viewport. */
export default function TextReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useMotion(ref, () => {
    SplitText.create(ref.current!, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true, // re-splits once fonts load and when the width changes
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        }),
    });
  });

  return (
    <h2 ref={ref} className={className}>
      {children}
    </h2>
  );
}
