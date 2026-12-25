import Link from "next/link";

export default function HiringBand() {
  return (
    <section className="bg-ink px-6 py-20 text-coal md:px-12 md:py-28">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="display text-[clamp(2.8rem,7vw,6.5rem)]">Guards wanted</h2>
          <p className="mt-4 max-w-md text-lg text-coal/80">
            Have a security licence? Send us your details and the hours you can work.
          </p>
        </div>
        <Link href="/careers" className="btn shrink-0 bg-coal text-ink hover:bg-coal-2">
          Apply as a guard
        </Link>
      </div>
    </section>
  );
}
