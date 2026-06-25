import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ShopPageClient from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Shop – Modest Collection | Modest Shop",
  description:
    "Explore our collection of premium hijabs, pashminas, abayas, maxi skirts, tunics, palazzo pants, and layered khimars. Find your style today.",
};

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <Suspense
          fallback={
            <div className="container mx-auto px-6 py-24 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-orange-500 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
                <p className="mt-4 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Loading Shop Collection...
                </p>
              </div>
            </div>
          }
        >
          <ShopPageClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
