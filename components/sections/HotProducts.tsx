"use client";

import { useState } from "react";
import Image from "next/image";
import ProductCard from "@/components/ui/ProductCard";
import type { FilterTab } from "@/lib/types";
import { PRODUCTS, FILTER_TABS } from "@/lib/data";

/**
 * FilterTabButton – Individual tab in the product filter bar.
 */
function FilterTabButton({
  tab,
  isActive,
  onClick,
}: {
  tab: FilterTab;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      id={`filter-${tab.id}`}
      onClick={onClick}
      className={`text-sm font-bold uppercase transition-colors ${
        isActive
          ? "border-b-2 border-orange-500 pb-1 text-orange-500"
          : "text-gray-400 hover:text-gray-800"
      }`}
    >
      {tab.label}
    </button>
  );
}

/**
 * HotProducts – Product grid with category filter tabs.
 *
 * Typography:
 * - h2: section title "Hot Product"
 * - h4: individual product names (via ProductCard)
 */
export default function HotProducts() {
  const [activeFilter, setActiveFilter] = useState(FILTER_TABS[0].id);

  return (
    <section id="hot-products" className="container mx-auto px-6 py-12">
      {/* Section Header */}
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-3xl font-extrabold uppercase tracking-wider text-gray-800">
          Hot Product
        </h2>
        <p className="mb-6 text-sm italic text-gray-400">
          Discover our latest modest collection
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-6">
          {FILTER_TABS.map((tab) => (
            <FilterTabButton
              key={tab.id}
              tab={tab}
              isActive={activeFilter === tab.id}
              onClick={() => setActiveFilter(tab.id)}
            />
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
