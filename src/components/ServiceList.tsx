"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { mainServices, subServices } from "@/config/services";

/** Oversized service roster. Hovering or focusing a row dims the others and shows its photo behind the list. */
export default function ServiceList({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const [active, setActive] = useState<number | null>(null);
  // Backdrops load the first time the visitor points at the list, not with the page.
  const [armed, setArmed] = useState(false);
  const show = (i: number) => {
    setActive(i);
    setArmed(true);
  };

  return (
    <section id="services" className="relative overflow-hidden bg-coal py-24 md:py-36">
      {armed &&
        mainServices.map((s, i) => (
          <div
            key={s.slug}
            aria-hidden
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={s.img} alt="" fill sizes="100vw" className="object-cover opacity-45" />
          </div>
        ))}

      <div className="relative z-10 px-6 md:px-12">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Heading className="display text-[clamp(2.4rem,5vw,4.5rem)]">Security services</Heading>
          <p className="max-w-sm text-base text-ink/75">
            Choose a service to tell us what you need. We will call you back to go over the details.
          </p>
        </div>
        <ul className="border-b border-ink/20" onPointerLeave={() => setActive(null)}>
          {mainServices.map((s, i) => {
            const subs = subServices(s.slug);
            return (
              <li
                key={s.slug}
                onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
                onFocus={(e) => e.target.matches(":focus-visible") && show(i)}
                onBlur={() => setActive(null)}
                className={`border-t border-ink/20 transition-opacity duration-300 ${active !== null && active !== i ? "opacity-40" : ""}`}
              >
                <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 py-5 md:py-6">
                  <span className="display text-[clamp(2rem,5.6vw,5.25rem)] transition-transform duration-300 md:group-hover:translate-x-4">
                    {s.title}
                  </span>
                  <Arrow />
                </Link>
                {subs.length > 0 && (
                  <ul className="-mt-1 flex flex-wrap gap-2 pb-6">
                    {subs.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={`/services/${sub.slug}`}
                          className="flex min-h-11 items-center border border-ink/30 bg-coal/40 px-4 text-sm transition-colors hover:bg-ink hover:text-coal"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-7 w-7 shrink-0 text-steel transition-transform duration-300 group-hover:translate-x-1 md:h-10 md:w-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}
