import {
  Navbar,
  HeroBanner,
  FeaturedCategories,
  HotProducts,
  PromoBanner,
  Footer,
} from "@/components/sections";

/**
 * HomePage – Main landing page for ModestShop.
 *
 * Section composition (top to bottom):
 * 1. Navbar          – Sticky navigation
 * 2. HeroBanner      – Full-width hero with h1 headline
 * 3. FeaturedCategories – Bento grid of collections
 * 4. HotProducts     – Filterable product grid
 * 5. PromoBanner     – Discount offer CTA
 * 6. Footer          – Site-wide footer
 *
 * Typography hierarchy across sections:
 * h1 (Hero) → h2 (Sections) → h3 (Categories) → h4 (Products) → h5/h6 (Footer)
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroBanner />
        <FeaturedCategories />
        <HotProducts />
        <PromoBanner />
      </main>
      <Footer />
    </>
  );
}
