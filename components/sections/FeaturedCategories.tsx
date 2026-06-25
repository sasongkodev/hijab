import Image from "next/image";
import Link from "next/link";

/**
 * CategoryBanner – A reusable collection card with image overlay.
 *
 * @param label     - Category label (e.g., "Pashmina")
 * @param title     - Two-line title displayed bold
 * @param imageSrc  - Product image path
 * @param imageAlt  - Accessible alt text
 */
function CategoryBanner({
  label,
  title,
  imageSrc,
  imageAlt,
}: {
  label: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <div className="group relative flex flex-1 cursor-pointer items-center justify-between overflow-hidden bg-gray-100 p-6">
      <div className="relative z-10">
        <p className="text-xs font-bold uppercase text-orange-500">{label}</p>
        <h3 className="mb-4 text-xl font-bold uppercase leading-tight">
          {title}
        </h3>
        <Link
          href="/shop"
          className="inline-block bg-black px-4 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-gray-800"
        >
          Shop Now
        </Link>
      </div>
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={200}
        height={250}
        className="absolute right-0 top-0 h-full w-auto object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

/**
 * FeaturedCategories – Bento-grid layout showcasing different collections.
 *
 * Grid structure (desktop):
 * - Col 1: Two stacked banners (Pashmina + Inner)
 * - Col 2: Large centered offer card (Premium Scarf)
 * - Col 3: Image card + Hot Offer banner
 *
 * Typography: h3 for category titles (consistent sub-heading level)
 */
export default function FeaturedCategories() {
  return (
    <section id="featured-categories" className="container mx-auto px-6 py-12">
      <div className="grid h-auto grid-cols-1 gap-6 md:h-[500px] md:grid-cols-3">
        {/* Column 1 – Stacked Banners */}
        <div className="flex flex-col gap-6">
          <CategoryBanner
            label="Pashmina"
            title={"New\nCollection"}
            imageSrc="/images/pashmina.png"
            imageAlt="Pashmina collection – premium soft fabric scarves"
          />
          <CategoryBanner
            label="Inner"
            title={"Hot\nCollection"}
            imageSrc="/images/inner.png"
            imageAlt="Inner hijab caps – comfortable base layers"
          />
        </div>

        {/* Column 2 – Center Offer Card */}
        <div className="group flex cursor-pointer flex-col items-center justify-center bg-gray-100 p-8 text-center">
          <Image
            src="/images/premium-scarf.png"
            alt="Premium silk scarf with intricate pattern"
            width={300}
            height={300}
            className="mb-6 transition-transform duration-500 group-hover:scale-105"
          />
          <h3 className="text-2xl font-bold uppercase text-orange-500">
            10% Offer
          </h3>
          <p className="mb-6 text-sm font-semibold uppercase text-gray-600">
            On Selected Models
          </p>
          <Link
            href="/shop"
            className="inline-block bg-black px-6 py-2 text-sm font-bold uppercase text-white transition-colors hover:bg-gray-800"
          >
            Shop Now
          </Link>
        </div>

        {/* Column 3 – Image + Hot Offer */}
        <div className="flex flex-col gap-6">
          <div className="group relative flex-1 cursor-pointer overflow-hidden bg-gray-100">
            <Image
              src="/images/modest-dress.png"
              alt="Elegant modest dress in earthy tones"
              width={400}
              height={300}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="group relative flex flex-1 cursor-pointer items-center justify-between overflow-hidden bg-gray-100 p-6">
            <div className="relative z-10">
              <h3 className="mb-1 text-xl font-bold uppercase">Hot</h3>
              <p className="mb-4 text-xs font-bold uppercase text-orange-500">
                Offer
              </p>
              <Link
                href="/shop"
                className="inline-block bg-black px-4 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-gray-800"
              >
                Shop Now
              </Link>
            </div>
            <Image
              src="/images/accessories.png"
              alt="Hijab accessories – pins, brooches, and clips"
              width={200}
              height={250}
              className="absolute right-0 top-0 h-full w-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
