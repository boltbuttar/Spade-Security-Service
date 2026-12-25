import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import { getService, services, subServices } from "@/config/services";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.summary} Request a call from Spade Security.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const parent = service.parent ? getService(service.parent) : undefined;
  const options = subServices(service.slug);

  return (
    <main id="main" className="bg-ink text-coal">
      <section className="relative flex min-h-[46svh] items-end overflow-hidden bg-coal px-6 pb-10 pt-32 text-ink md:min-h-[58svh] md:px-12 md:pb-14">
        <Image src={service.img} alt="" fill preload sizes="100vw" className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/40 to-coal/10" />
        <div className="relative">
          <Link href={parent ? `/services/${parent.slug}` : "/services"} className="u-link mb-4 inline-block py-2">
            {parent ? parent.title : "All services"}
          </Link>
          <h1 className="display text-[clamp(2.8rem,8vw,7.5rem)] text-balance">{service.title}</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/90 md:text-xl">{service.summary}</p>
        </div>
      </section>

      <div className="grid gap-14 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <h2 className="display text-4xl">What we cover</h2>
          <ul className="mt-6 border-b border-coal/20 text-lg">
            {service.covers.map((c) => (
              <li key={c} className="border-t border-coal/20 py-3.5">
                {c}
              </li>
            ))}
          </ul>
          {options.length > 0 && (
            <>
              <h2 className="display mt-12 text-4xl">Choose a specific service</h2>
              <ul className="mt-6 flex flex-col gap-2">
                {options.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/services/${o.slug}`}
                      className="block border border-coal/45 px-5 py-4 transition-colors hover:bg-coal hover:text-ink"
                    >
                      <span className="block text-lg font-semibold">{o.title}</span>
                      <span className="mt-1 block opacity-80">{o.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-10 text-coal/80">All our guards are unarmed. We are available 24/7/365.</p>
        </div>

        <div className="order-1 bg-steel/45 p-5 sm:p-8 md:p-10 lg:order-2 lg:col-span-7">
          <h2 className="display text-[clamp(2.4rem,4.5vw,4rem)]">Tell us what you need</h2>
          <p className="mb-8 mt-3 max-w-lg text-lg text-coal/85">
            Leave your contact details and we will call you about {service.title}.
          </p>
          <EnquiryForm key={service.slug} service={service} />
        </div>
      </div>
    </main>
  );
}
