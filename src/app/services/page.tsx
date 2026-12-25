import type { Metadata } from "next";
import ServiceList from "@/components/ServiceList";

export const metadata: Metadata = {
  title: "Security Services",
  description:
    "Private, commercial, construction, mall, retail, on-call, bank, event and institutional security with unarmed guards, 24/7/365.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main" className="pt-12">
      <ServiceList as="h1" />
    </main>
  );
}
