import { site } from "@/config/site";
import EnquiryForm from "./EnquiryForm";

const linkCls = "text-lg font-medium underline underline-offset-4 hover:no-underline";

export default function AreasAndContact() {
  return (
    <>
      <section id="areas" className="bg-coal px-6 py-24 md:px-12 md:py-36">
        <h2 className="mb-10 text-lg text-ink/75">Areas we serve</h2>
        <ul className="display flex flex-wrap gap-x-8 gap-y-3 text-[clamp(2.8rem,7.5vw,6.5rem)] md:gap-x-12">
          {site.areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className="bg-steel px-6 py-24 text-coal md:px-12 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(3.2rem,7vw,6.5rem)] text-balance">Request security</h2>
            <p className="mt-6 max-w-md text-lg text-coal/85">
              Tell us who or what needs looking after. We will contact you to understand the details before anything is
              arranged.
            </p>
            {(site.phone || site.email || site.address) && (
              <address className="mt-10 flex flex-col items-start gap-3 border-t border-coal/30 pt-6 not-italic">
                {site.phone && (
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={linkCls}>
                    {site.phone}
                  </a>
                )}
                {site.email && (
                  <a href={`mailto:${site.email}`} className={linkCls}>
                    {site.email}
                  </a>
                )}
                {site.address && <span>{site.address}</span>}
              </address>
            )}
          </div>
          <div className="bg-ink p-5 sm:p-8 md:p-10 lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
