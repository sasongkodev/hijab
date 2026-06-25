"use client";

import Link from "next/link";
import {
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  MessageCircle,
  Rss,
} from "lucide-react";

/**
 * Footer link column data
 */
const FOOTER_COLUMNS = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Hijab", href: "/shop?cat=hijab" },
      { label: "Pashmina", href: "/shop?cat=pashmina" },
      { label: "Abaya", href: "/shop?cat=abaya" },
      { label: "Inner", href: "/shop?cat=inner" },
      { label: "Accessories", href: "/shop?cat=accessories" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Return Policy", href: "/returns" },
      { label: "Shipping Info", href: "/shipping" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Track Order", href: "/track" },
    ],
  },
];

const SOCIAL_ICONS = [
  { icon: Globe, label: "Website", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
  { icon: MessageCircle, label: "WhatsApp", href: "#" },
  { icon: Rss, label: "RSS Feed", href: "#" },
];

/**
 * Footer – Site-wide footer with newsletter, links, contact info, and socials.
 *
 * Typography:
 * - h5: column headings
 * - h6: newsletter heading
 */
export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container mx-auto grid grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
        {/* Brand + Description */}
        <div className="lg:col-span-2">
          <Link href="/" className="mb-4 flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-orange-500" />
            <span className="text-xl font-bold tracking-wider text-white">
              MODEST<span className="text-orange-500">SHOP</span>
            </span>
          </Link>
          <p className="mb-6 text-sm leading-relaxed text-gray-400">
            Your one-stop destination for elegant and modest fashion. We believe
            modesty is timeless style. Shop premium hijabs, abayas, and modest
            clothing that makes you feel confident and beautiful.
          </p>

          {/* Contact Info */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-500" />
              <span>123 Modest Street, Jakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-orange-500" />
              <span>+62 812 3456 7890</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-orange-500" />
              <span>hello@modestshop.com</span>
            </div>
          </div>
        </div>

        {/* Link Columns */}
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {column.title}
            </h5>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-orange-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Newsletter Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <div>
            <h6 className="text-sm font-bold uppercase tracking-wider text-white">
              Subscribe to our Newsletter
            </h6>
            <p className="text-xs text-gray-400">
              Get exclusive offers and latest updates
            </p>
          </div>
          <form
            className="flex w-full max-w-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              id="newsletter-email"
              placeholder="Enter your email..."
              aria-label="Email for newsletter"
              className="flex-1 bg-gray-800 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              id="newsletter-submit"
              className="bg-orange-500 px-6 py-2 text-sm font-bold uppercase text-white transition-colors hover:bg-orange-600"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row">
          <p className="text-xs text-gray-500">
            © 2026 ModestShop. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            {SOCIAL_ICONS.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="rounded-full bg-gray-800 p-2 transition-colors hover:bg-orange-500"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
