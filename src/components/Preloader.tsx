"use client";
import { useEffect, useState } from "react";
import { SpadeMark } from "./Logo";

let shown = false;

/** Short logo reveal on the first full page load. Pure CSS, so it always clears even if scripts are slow. */
export default function Preloader() {
  const [done, setDone] = useState(() => shown);

  useEffect(() => {
    shown = true;
    const id = window.setTimeout(() => setDone(true), 1400);
    return () => window.clearTimeout(id);
  }, []);

  if (done) return null;
  return (
    <div aria-hidden className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-coal text-ink">
      <SpadeMark className="preloader-mark h-[26vh]" />
    </div>
  );
}
