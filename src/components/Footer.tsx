import Link from "next/link";
import { site } from "@/config/site";
import { mainServices } from "@/config/services";
import { SpadeMark, Wordmark } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-coal px-6 pb-8 pt-20 md:px-12">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SpadeMark className="h-28" />
          <p className="mt-6 max-w-xs text-ink/75">{site.tagline}</p>
        </div>
        <nav aria-label="Services" className="md:col-span-5">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {mainServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="u-link inline-block py-2">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site" className="md:col-span-3">
          <ul>
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="u-link inline-block py-2">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contact" className="u-link inline-block py-2">
                Request security
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <Wordmark className="mt-20 w-full" />
      <div className="mt-8 flex flex-col justify-between gap-2 text-sm text-ink/70 md:flex-row">
        <span>© {site.name}</span>
        {site.licence && <span>Licence {site.licence}</span>}
      </div>
    </footer>
  );
}
