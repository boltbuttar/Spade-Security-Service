import Image from "next/image";

/** The client's own uniform and patrol vehicle artwork. */
export default function Presence() {
  return (
    <section className="bg-ink px-6 py-24 text-coal md:px-12 md:py-36">
      <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-end">
        <h2 className="display text-[clamp(2.8rem,7vw,6.5rem)] text-balance">You will know it is us</h2>
        <p className="max-w-md text-base leading-relaxed text-coal/75 md:text-lg">
          The same mark on every shirt and every vehicle, so staff, residents and guests can see at a glance who is
          looking after the site.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-[2fr_0.9fr] md:gap-6">
        <div className="relative aspect-[2/1] overflow-hidden md:aspect-auto">
          <Image
            src="/media/brand/suv-right.jpg"
            alt="White patrol SUV with the Spade Security logo on the door"
            fill
            sizes="(min-width: 768px) 68vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[8/9] overflow-hidden">
          <Image
            src="/media/brand/uniform-front.jpg"
            alt="Grey Spade Security uniform shirt with the logo on the chest and sleeves"
            fill
            sizes="(min-width: 768px) 32vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
