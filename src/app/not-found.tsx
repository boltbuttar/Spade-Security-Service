import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[80svh] flex-col items-start justify-center px-6 pt-24 md:px-12">
      <h1 className="display text-[clamp(3rem,9vw,8rem)]">Page not found</h1>
      <p className="mt-4 text-lg text-ink/80">This page does not exist or has moved.</p>
      <Link href="/services" className="btn mt-8 bg-ink text-coal hover:bg-steel">
        See our services
      </Link>
    </main>
  );
}
