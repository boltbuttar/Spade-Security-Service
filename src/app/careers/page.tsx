import type { Metadata } from "next";
import Image from "next/image";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Security Guard Jobs",
  description: "Apply to work as a security guard with Spade Security. Send your licence number, availability and contact details.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <main id="main" className="grid bg-ink text-coal lg:grid-cols-12">
      <div className="relative flex min-h-[46svh] items-end overflow-hidden bg-steel px-6 pb-10 pt-28 md:px-12 lg:sticky lg:top-0 lg:col-span-5 lg:h-svh lg:pb-14">
        <Image
          src="/media/brand/uniform-front.jpg"
          alt="Grey Spade Security uniform shirt"
          fill
          preload
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/50 to-transparent" />
        <div className="relative text-ink">
          <h1 className="display text-[clamp(3.2rem,7vw,6.5rem)]">Work with us</h1>
          <p className="mt-4 max-w-md text-lg text-ink/90">
            We are hiring licensed security guards. Fill in the form and our team will review your details.
          </p>
        </div>
      </div>
      <div className="px-6 py-14 md:px-12 lg:col-span-7 lg:pb-24 lg:pt-32">
        <div className="max-w-2xl">
          <h2 className="display mb-8 text-[clamp(2.4rem,4.5vw,4rem)]">Guard application</h2>
          <ApplicationForm />
        </div>
      </div>
    </main>
  );
}
