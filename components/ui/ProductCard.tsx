import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

/**
 * ProductCard – Displays a single product with hover effects.
 *
 * Features:
 * - Badge overlay (NEW / discount)
 * - Wishlist heart icon on hover
 * - Aspect ratio 3:4 for consistency
 *
 * Typography: h4 for product names (appropriate sub-heading level)
 */
export default function ProductCard({ product }: ProductCardProps) {
  const badgeColor =
    product.badge?.variant === "new" ? "bg-emerald-500" : "bg-orange-500";

  return (
    <article className="group" id={`product-${product.id}`}>
      <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-gray-100">
        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute left-2 top-2 z-10 rounded px-2 py-1 text-[10px] font-bold text-white ${badgeColor}`}
          >
            {product.badge.label}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-2 top-2 z-10 rounded-full bg-white p-2 shadow-md opacity-0 transition-all duration-300 hover:text-orange-500 group-hover:opacity-100"
        >
          <Heart className="h-4 w-4" />
        </button>

        {/* Product Image */}
        <div className="relative h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="text-center">
        <h4 className="cursor-pointer text-sm font-semibold text-gray-600 transition-colors hover:text-orange-500">
          {product.name}
        </h4>
        <div className="mt-1 flex items-center justify-center gap-2">
          <p className="font-bold text-gray-800">
            ${product.price.toFixed(2)}
          </p>
          {product.originalPrice && (
            <p className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </p>
          )}
        </div>

        {/* Buy Now → Checkout with Midtrans */}
        <Link
          href={`/checkout?product=${product.id}`}
          className="mt-3 inline-block w-full rounded-md bg-black py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-orange-500"
        >
          Buy Now
        </Link>
      </div>
    </article>
  );
}
