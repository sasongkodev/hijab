import Image from "next/image";
import Link from "next/link";

/**
 * HeroBanner – Full-width hero section with gradient background.
 *
 * Layout:
 * - Left: headline typography (h2 + h1), discount badge, CTA button
 * - Right: hero model image with drop shadow
 * - Background: large watermark text "HIJAB" for depth
 *
 * Typography hierarchy:
 * - h2: secondary headline (light weight, large)
 * - h1: primary headline (extra bold, largest on page)
 */
export default function HeroBanner() {
  return (
    <header
      id="hero-banner"
      className="relative flex min-h-[500px] w-full items-center overflow-hidden bg-gradient-to-r from-orange-400 to-orange-300"
    >
      {/* Background Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
        <span className="text-[10rem] font-bold tracking-tighter text-white md:text-[15rem]">
          HIJAB
        </span>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto flex flex-col items-center justify-between px-6 md:flex-row">
        {/* Left Text Block */}
        <div className="mb-10 space-y-2 text-center md:mb-0 md:w-1/2 md:text-left">
          <h2 className="text-4xl font-light uppercase text-gray-800 md:text-5xl lg:text-6xl">
            Live For
          </h2>
          <h1 className="text-5xl font-extrabold uppercase tracking-wide text-white drop-shadow-lg md:text-7xl lg:text-8xl">
            Modesty
          </h1>
          <p className="mt-4 text-lg font-bold tracking-widest text-white">
            SAVE UP TO 50%
          </p>
          <div className="pt-6">
            <Link
              href="/shop"
              id="hero-cta"
              className="inline-block bg-black px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gray-800"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Right Model Image */}
        <div className="flex justify-center md:w-1/2 md:justify-end">
          <Image
            src="/images/hero-model.png"
            alt="Elegant woman wearing a beautiful orange hijab and modest fashion outfit"
            width={400}
            height={550}
            priority
            className="h-[350px] object-cover drop-shadow-2xl md:h-[450px] lg:h-[550px]"
          />
        </div>
      </div>
    </header>
  );
}
