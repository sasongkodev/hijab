/**
 * Type definitions for Modest Shop e-commerce
 */

/** Product badge types */
export type BadgeVariant = "new" | "sale";

/** Represents a product badge (NEW, discount %, etc.) */
export interface ProductBadge {
  label: string;
  variant: BadgeVariant;
}

/** Represents a single product item */
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: ProductBadge;
  category: "hijab" | "pashmina" | "abaya" | "inner" | "accessories" | "dress" | "pants";
  colors?: string[];
}

/** Represents a single blog post item */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

/** Navigation link item */
export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isActive?: boolean;
}

/** Category card for featured collections grid */
export interface CategoryCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText?: string;
}

/** Product filter tab */
export interface FilterTab {
  id: string;
  label: string;
  isActive?: boolean;
}
