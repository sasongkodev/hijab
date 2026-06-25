import Link from "next/link";

/**
 * PromoBanner – Full-width promotional banner with countdown and CTA.
 *
 * Typography:
 * - h3: promotional headline
 * - Large number: countdown/days display
 */
export default function PromoBanner() {
  return (
    <section id="promo-banner" className="container mx-auto px-6 py-12">
      <div className="flex flex-col items-center justify-between gap-6 overflow-hidden rounded-lg bg-gray-100 p-8 md:flex-row">
        {/* Left: Countdown + Message */}
        <div className="flex flex-col items-center gap-6 md:flex-row">
          {/* Days Counter */}
          <div className="rounded bg-white px-4 py-2 text-center shadow-sm">
            <span className="block text-2xl font-bold text-gray-800">
              1041
            </span>
            <span className="text-xs uppercase text-gray-500">Days</span>
          </div>

          {/* Promo Text */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold uppercase text-gray-800 md:text-2xl">
              20% Off For All Hijab Collection
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Grab it fast, limited time offer!
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/shop"
          id="promo-cta"
          className="inline-block bg-orange-500 px-8 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-orange-600"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
