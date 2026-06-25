import type { NavLink, Product, FilterTab, BlogPost } from "./types";

/**
 * Navigation links for the main menu
 */
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", hasDropdown: true, isActive: true },
  { label: "Shop", href: "/shop", hasDropdown: true },
  { label: "Blog", href: "/blog", hasDropdown: true },
  { label: "About Us", href: "/about" },
];

/**
 * Product filter tabs for Hot Products section
 */
export const FILTER_TABS: FilterTab[] = [
  { id: "new-arrival", label: "New Arrival", isActive: true },
  { id: "best-sellers", label: "Best Sellers" },
  { id: "featured", label: "Featured Products" },
  { id: "on-sale", label: "On Sale" },
];

/**
 * Product catalog data
 */
export const PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Premium Silk Hijab",
    price: 24.0,
    image: "/images/product-silk-hijab.png",
    badge: { label: "NEW", variant: "new" },
    category: "hijab",
    colors: ["gold", "cream", "rose"],
  },
  {
    id: "prod-002",
    name: "Jersey Shawl",
    price: 18.5,
    originalPrice: 21.76,
    image: "/images/product-jersey-shawl.png",
    badge: { label: "-15%", variant: "sale" },
    category: "pashmina",
    colors: ["mauve", "black", "grey"],
  },
  {
    id: "prod-003",
    name: "Pleated Maxi Skirt",
    price: 45.0,
    image: "/images/product-pleated-skirt.png",
    category: "dress",
    colors: ["green", "beige", "black"],
  },
  {
    id: "prod-004",
    name: "Everyday Abaya",
    price: 65.0,
    image: "/images/product-abaya.png",
    badge: { label: "NEW", variant: "new" },
    category: "abaya",
    colors: ["black", "navy", "brown"],
  },
  {
    id: "prod-005",
    name: "Long Tunic",
    price: 32.0,
    image: "/images/product-tunic.png",
    category: "dress",
    colors: ["terracotta", "white", "black"],
  },
  {
    id: "prod-006",
    name: "Chiffon Square",
    price: 15.0,
    image: "/images/product-chiffon-square.png",
    badge: { label: "NEW", variant: "new" },
    category: "hijab",
    colors: ["lilac", "pink", "cream"],
  },
  {
    id: "prod-007",
    name: "Wide Palazzo Pants",
    price: 38.0,
    image: "/images/product-palazzo-pants.png",
    category: "pants",
    colors: ["navy", "black", "grey"],
  },
  {
    id: "prod-008",
    name: "Layered Khimar",
    price: 28.0,
    image: "/images/product-khimar.png",
    badge: { label: "NEW", variant: "new" },
    category: "hijab",
    colors: ["burgundy", "black", "navy"],
  },
];

/**
 * 3 High-quality blog articles for ModestShop
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-001",
    slug: "5-modern-ways-style-silk-hijab",
    title: "5 Modern Ways to Style Your Premium Silk Hijab",
    excerpt: "Discover how to style premium silk hijabs for both casual and formal occasions with these simple, elegant drapery techniques.",
    category: "Styling Guide",
    date: "June 24, 2026",
    author: "Amina Al-Jamil",
    readTime: "5 min read",
    image: "/images/premium-scarf.png",
    content: `
Silk hijabs are the ultimate statement of luxury and grace in modest fashion. However, styling a material that is naturally smooth and fluid can sometimes present a challenge. In this guide, we break down five contemporary drape styles that ensure comfort, security, and a beautiful silhouette.

### 1. The Classic Side Drape
A timeless look suitable for office wear or business meetings. Fold your silk square into a triangle, place it over an inner cap, pin it under the chin with a small safety pin, and throw one end over your shoulder. Smooth out the silk to show off its gorgeous sheen.

### 2. The Elegant Over-the-Shoulder Wrap
Perfect for evening events or weddings. Secure the hijab with one side longer than the other. Take the longer end, wrap it loosely around the back of your neck, and pin it to the side of your shoulder with an embellished brooch. This style offers great chest coverage while highlighting the beautiful drape of premium silk.

### 3. The Modern Turban Style
Ideal for a contemporary, high-fashion look. Tie your hair in a neat bun, use a matching non-slip inner cap, fold the hijab into a wide band or triangle, and wrap it around the head, securing the ends at the back of the neck. This style is perfect for showing off statement earrings and high necklines.

### 4. The Half-Tuck Casual Look
For casual weekend outings, fold the hijab slightly off-center to create asymmetrical folds. Wrap the longer side around your head loosely and let it hang down the front, while tucking the shorter side neatly inside your tunic or jacket.

### 5. Fabric Care Tips for Silk Hijabs
To keep your silk hijabs looking new, always hand wash them in cool water with a mild detergent. Avoid wringing or twisting the fabric; instead, lay it flat on a clean towel to dry. Always use a low heat setting when ironing, and place a thin cotton cloth between the iron and the silk to prevent scorching.
    `
  },
  {
    id: "blog-002",
    slug: "choosing-right-inner-hijab-comfort-style",
    title: "Choosing the Right Inner Hijab: Comfort Meets Style",
    excerpt: "An in-depth guide on choosing the best inner fabrics (ninja, bandana, neck-cover) for all-day breathability and non-slip security.",
    category: "Fabric & Care",
    date: "June 20, 2026",
    author: "Fatima Zehra",
    readTime: "4 min read",
    image: "/images/inner.png",
    content: `
An inner hijab (or under-cap) is the foundation of any comfortable and secure hijab style. It keeps hair in place, prevents sheer hijabs from being transparent, and provides a non-slip base for slippery fabrics like silk and chiffon. But with so many types available, how do you choose the right one?

### 1. The Classic Bandana Inner
This is a simple tube-like band that covers the front of the head. It is excellent for beginners and works best under cotton or viscose hijabs. Choose a bamboo or organic cotton jersey fabric to ensure maximum breathability.

### 2. The Full-Coverage Ninja Inner
The Ninja inner is a game-changer. It covers the head, ears, and neck completely, allowing you to style your hijab loosely without worrying about exposing your neck. Look for styles with an adjustable tie at the back to prevent ear pressure.

### 3. Material Matters: Cotton vs. Bamboo Jersey
*   **Cotton Jersey**: Soft, sturdy, and highly absorbant. It's great for daily wear but can feel warm in high humidity.
*   **Bamboo Fiber**: Extremely soft, naturally hypoallergenic, and has moisture-wicking properties. It's the premium choice for sensitive skin and hot weather.

### 4. Preventing "Hijab Headaches"
Many women experience headaches from inners that are too tight. To prevent this, avoid using inners with tight elastic bands around the forehead. Opt for tie-back designs that allow you to customize the tightness to your comfort level.
    `
  },
  {
    id: "blog-003",
    slug: "rise-of-modest-fashion-elegant-timeless-trends",
    title: "The Rise of Modest Fashion: Elegant and Timeless Trends",
    excerpt: "How modest fashion has evolved from a cultural choice to a global runway phenomenon, emphasizing clean lines and high-quality tailoring.",
    category: "Fashion Trends",
    date: "June 15, 2026",
    author: "Yasmin Noor",
    readTime: "6 min read",
    image: "/images/hero-model.png",
    content: `
Modest fashion has transitioned from a niche segment to a major global movement. Today, women of all backgrounds are choosing loose silhouettes, layering, and sophisticated necklines. Modesty is no longer just a cultural or religious preference; it is a powerful fashion statement.

### The Modern Modest Aesthetic
Modern modest fashion is defined by minimalism, clean lines, and tailored cuts. Rather than simply hiding the body, it uses structured fabrics, asymmetrical cuts, and beautiful drapery to create an elegant and powerful aesthetic. Think oversized tunics paired with wide-leg pants, pleated maxi skirts, and flowing abayas styled with contemporary belts.

### Sustainability and Premium Materials
As the movement grows, there is a strong focus on sustainability. Modest dressers are increasingly opting for natural fibers like linen, Tencel, organic cotton, and silk. These fabrics not only drape beautifully but are also durable, supporting a "buy less, choose well" philosophy.

### Empowerment through Choice
Ultimately, the rise of modest fashion is about representation and choice. It celebrates the idea that elegance, style, and beauty do not require exposing skin. By reclaiming control over how they present themselves to the world, women are redefining style on their own terms.
    `
  }
];
