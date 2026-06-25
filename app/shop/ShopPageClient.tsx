"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, ArrowUpDown, RotateCcw, Search } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import type { Product } from "@/lib/types";
import ProductCard from "@/components/ui/ProductCard";

// Categories metadata for counts
const CATEGORIES = [
  { id: "all", label: "All Items" },
  { id: "hijab", label: "Hijab" },
  { id: "pashmina", label: "Pashmina" },
  { id: "abaya", label: "Abaya" },
  { id: "inner", label: "Inner" },
  { id: "accessories", label: "Accessories" },
  { id: "dress", label: "Dress" },
  { id: "pants", label: "Pants" },
];

// Price ranges metadata
const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under-25", label: "Under $25" },
  { id: "25-50", label: "$25 to $50" },
  { id: "over-50", label: "Over $50" },
];

// Available colors metadata
const COLORS = [
  { id: "gold", label: "Gold", hex: "#D4AF37" },
  { id: "cream", label: "Cream", hex: "#FFFDD0" },
  { id: "rose", label: "Rose", hex: "#FF007F" },
  { id: "mauve", label: "Mauve", hex: "#E0B0FF" },
  { id: "black", label: "Black", hex: "#000000" },
  { id: "grey", label: "Grey", hex: "#808080" },
  { id: "green", label: "Sage Green", hex: "#8F9779" },
  { id: "beige", label: "Beige", hex: "#F5F5DC" },
  { id: "navy", label: "Navy", hex: "#000080" },
  { id: "brown", label: "Brown", hex: "#A52A2A" },
  { id: "terracotta", label: "Terracotta", hex: "#E2725B" },
  { id: "white", label: "White", hex: "#FFFFFF" },
  { id: "lilac", label: "Lilac", hex: "#C8A2C8" },
  { id: "pink", label: "Pink", hex: "#FFC0CB" },
  { id: "burgundy", label: "Burgundy", hex: "#800020" },
];

export default function ShopPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State from URL query or defaults
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("default");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state with query parameters on load
  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && CATEGORIES.some((c) => c.id === cat)) {
      setSelectedCategory(cat);
    }
    const q = searchParams.get("q");
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Compute category item counts based on all products
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    PRODUCTS.forEach((product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter and sort logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by Category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Price Range
    if (selectedPriceRange !== "all") {
      if (selectedPriceRange === "under-25") {
        result = result.filter((p) => p.price < 25);
      } else if (selectedPriceRange === "25-50") {
        result = result.filter((p) => p.price >= 25 && p.price <= 50);
      } else if (selectedPriceRange === "over-50") {
        result = result.filter((p) => p.price > 50);
      }
    }

    // Filter by Color
    if (selectedColor !== "all") {
      result = result.filter((p) => p.colors?.includes(selectedColor));
    }

    // Filter by Search Query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [selectedCategory, selectedPriceRange, selectedColor, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSelectedPriceRange("all");
    setSelectedColor("all");
    setSearchQuery("");
    setSortBy("default");
    router.replace("/shop");
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-wider text-gray-400">
        <ol className="flex items-center space-x-2">
          <li>
            <a href="/" className="hover:text-orange-500 transition-colors">Home</a>
          </li>
          <li>/</li>
          <li className="text-gray-800 font-bold" aria-current="page">Shop</li>
        </ol>
      </nav>

      {/* Page Header (h1 - industry-standard) */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold uppercase tracking-wider text-gray-900 md:text-5xl">
          Modest Collection
        </h1>
        <p className="mt-2 text-sm text-gray-500 italic">
          Carefully curated, high-quality modest wear designed for modern elegance.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden w-64 shrink-0 lg:block space-y-8">
          {/* Search Box */}
          <div className="border-b border-gray-150 pb-6">
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">
              Search Products
            </h5>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Categories Filter (h5) */}
          <div className="border-b border-gray-150 pb-6">
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">
              Categories
            </h5>
            <div className="space-y-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex w-full items-center justify-between text-sm transition-colors ${
                    selectedCategory === cat.id
                      ? "font-semibold text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                >
                  <span className="capitalize">{cat.label}</span>
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter (h5) */}
          <div className="border-b border-gray-150 pb-6">
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">
              Filter by Price
            </h5>
            <div className="space-y-2">
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  onClick={() => setSelectedPriceRange(range.id)}
                  className={`flex w-full items-center text-sm transition-colors ${
                    selectedPriceRange === range.id
                      ? "font-semibold text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Colors Filter (h5) */}
          <div>
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">
              Colors
            </h5>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedColor("all")}
                className={`rounded px-2.5 py-1 text-xs border transition-colors ${
                  selectedColor === "all"
                    ? "border-orange-500 bg-orange-50 text-orange-600 font-semibold"
                    : "border-gray-200 bg-white text-gray-600 hover:border-orange-300"
                }`}
              >
                All Colors
              </button>
              {COLORS.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  title={color.label}
                  className={`group relative flex h-6 w-6 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-110 ${
                    selectedColor === color.id
                      ? "border-orange-500 ring-2 ring-orange-200"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="sr-only">{color.label}</span>
                  {selectedColor === color.id && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        color.hex === "#FFFFFF" || color.hex === "#FFFDD0"
                          ? "bg-black"
                          : "bg-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={handleResetFilters}
            className="flex w-full items-center justify-center gap-2 border border-gray-300 rounded py-2 text-sm font-bold uppercase tracking-wider hover:bg-gray-50 transition-colors text-gray-700"
          >
            <RotateCcw className="h-4 w-4" /> Reset Filters
          </button>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Top Control Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-150 pb-4">
            <p className="text-sm text-gray-500">
              Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
            </p>

            <div className="flex items-center gap-4">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="flex items-center gap-1 border border-gray-300 rounded px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-gray-700 focus:outline-none"
                >
                  <option value="default">Default Sorting</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Product Name: A to Z</option>
                  <option value="name-desc">Product Name: Z to A</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-gray-100 p-4 mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 uppercase">No products found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjustment of search term or clear some filter values.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-4 bg-black text-white px-6 py-2 text-sm font-bold uppercase hover:bg-gray-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setIsMobileFilterOpen(false)}
        />
      )}

      {/* Mobile Drawer Panel */}
      <div
        className={`fixed bottom-0 top-0 right-0 z-50 w-80 max-w-[80vw] bg-white p-6 shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileFilterOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <h3 className="text-lg font-bold uppercase text-gray-900">Filters</h3>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="text-sm font-semibold text-gray-500 hover:text-black"
            >
              Close
            </button>
          </div>

          {/* Search Box */}
          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
              Search
            </h5>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
              Categories
            </h5>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setIsMobileFilterOpen(false);
                  }}
                  className={`flex w-full items-center justify-between text-sm py-1.5 transition-colors ${
                    selectedCategory === cat.id
                      ? "font-semibold text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                >
                  <span className="capitalize">{cat.label}</span>
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
              Price Range
            </h5>
            <div className="space-y-1">
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  onClick={() => {
                    setSelectedPriceRange(range.id);
                    setIsMobileFilterOpen(false);
                  }}
                  className={`flex w-full items-center text-sm py-1.5 transition-colors ${
                    selectedPriceRange === range.id
                      ? "font-semibold text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
              Colors
            </h5>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setSelectedColor("all");
                  setIsMobileFilterOpen(false);
                }}
                className={`rounded px-2.5 py-1 text-xs border transition-colors ${
                  selectedColor === "all"
                    ? "border-orange-500 bg-orange-50 text-orange-600 font-semibold"
                    : "border-gray-200 bg-white text-gray-600"
                }`}
              >
                All
              </button>
              {COLORS.map((color) => (
                <button
                  key={color.id}
                  onClick={() => {
                    setSelectedColor(color.id);
                    setIsMobileFilterOpen(false);
                  }}
                  title={color.label}
                  className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                    selectedColor === color.id
                      ? "border-orange-500 ring-2 ring-orange-200"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {selectedColor === color.id && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        color.hex === "#FFFFFF" || color.hex === "#FFFDD0"
                          ? "bg-black"
                          : "bg-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={() => {
              handleResetFilters();
              setIsMobileFilterOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 border border-gray-300 rounded py-2 text-sm font-bold uppercase hover:bg-gray-50 transition-colors text-gray-700"
          >
            <RotateCcw className="h-4 w-4" /> Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
