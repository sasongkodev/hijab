import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, ShieldCheck, Earth, Check } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About Us – Our Story & Values | Modest Shop",
  description:
    "Learn about ModestShop, our journey to redefine modest fashion, our commitment to premium materials, ethical production, and modern design.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "We source only the finest fabrics, from premium Turkish silk to breathable bamboo jersey, ensuring durability and luxurious comfort.",
  },
  {
    icon: Heart,
    title: "Timeless Modesty",
    description:
      "Our designs focus on elegant draping and loose silhouettes that celebrate modesty without compromising on modern aesthetic standards.",
  },
  {
    icon: Sparkles,
    title: "Innovative Design",
    description:
      "We continuously innovate our cuts, inner caps, and fabric blends to provide non-slip, all-day comfort for active modern lifestyles.",
  },
  {
    icon: Earth,
    title: "Ethical & Conscious",
    description:
      "We partner with responsible manufacturers who ensure fair wages, safe working conditions, and support sustainable production methods.",
  },
];

const FEATURES = [
  "Hand-selected premium natural fibers",
  "Tailored specifically for elegant draping",
  "Non-slip and breathable inner caps",
  "Wide range of curated, harmonious colors",
  "Secure payment and global tracked shipping",
  "Dedicated customer support and size guide assistance",
];

/**
 * AboutPage – Server component representing the About Us page.
 *
 * Typography:
 * - h1: Page title ("Our Story")
 * - h2: Section titles ("Our Core Values", "Why ModestShop?")
 * - h3: Card headings, sub-headings
 */
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        {/* Banner Section */}
        <section className="bg-orange-50 py-16 text-center border-b border-orange-100">
          <div className="container mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-wider text-orange-600/80">
              <ol className="flex items-center justify-center space-x-2">
                <li>
                  <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>/</li>
                <li className="font-bold">About Us</li>
              </ol>
            </nav>
            <h1 className="text-4xl font-extrabold uppercase tracking-wider text-gray-950 md:text-5xl">
              About ModestShop
            </h1>
            <p className="mt-2 text-sm text-gray-600 max-w-lg mx-auto">
              Empowering women with modern, high-quality, and elegant modest fashion choices.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Story Text */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Established 2026
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
                Redefining Elegance in Modest Fashion
              </h2>
              <p className="text-gray-600 leading-relaxed">
                ModestShop was born out of a simple vision: to create a premium destination where modern design meets traditional modesty. We realized that finding high-quality hijabs, abayas, and modest wear that drape beautifully, stay secure, and look contemporary can often be a challenge.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We set out to change that by curating premium materials—like fine Turkish silk, soft bamboo jersey, and breathable linens—and crafting them into elegant silhouettes that empower women to feel confident, stylish, and comfortable all day long.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-block bg-black px-8 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gray-800"
                >
                  Explore Collection
                </Link>
              </div>
            </div>

            {/* Story Visual */}
            <div className="relative aspect-[4/3] overflow-hidden rounded bg-gray-100 shadow-md">
              <Image
                src="/images/hero-model.png"
                alt="ModestShop Styling Model"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Our Core Values Section */}
        <section className="bg-white border-y border-gray-150 py-16">
          <div className="container mx-auto px-6">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold uppercase tracking-wider text-gray-900">
                Our Core Values
              </h2>
              <p className="mt-2 text-sm text-gray-500 italic">
                The principles that guide our curation, design, and customer care.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center p-6 text-center border border-gray-100 rounded bg-gray-50 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="mb-4 rounded-full bg-orange-100 p-3 text-orange-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-base font-bold text-gray-900 uppercase">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Feature list */}
        <section className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Visual */}
            <div className="relative aspect-[4/3] overflow-hidden rounded bg-gray-100 shadow-md order-last lg:order-first">
              <Image
                src="/images/pashmina.png"
                alt="Premium Pashmina Fabrics"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* List */}
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
                Why Shop With ModestShop?
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We pay attention to the smallest details, ensuring that every product you receive matches your expectation of luxury, quality, and timeless style.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FEATURES.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="mt-0.5 rounded-full bg-emerald-100 p-1 text-emerald-600 shrink-0">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
