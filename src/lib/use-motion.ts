"use client";
import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Runs GSAP animations inside `scope`, and skips them for people who prefer reduced motion. */
export function useMotion(scope: RefObject<HTMLElement | null>, animate: (mm: gsap.MatchMedia) => void) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => animate(mm));
    },
    { scope }
  );
}
