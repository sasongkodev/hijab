"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

const MotionLink = motion.create(Link);

/**
 * Navbar – Sticky top navigation with responsive mobile drawer.
 *
 * Features:
 * - Brand logo with cart icon accent
 * - Desktop horizontal links with dropdown indicators
 * - Icon group (search)
 * - Mobile hamburger menu with slide-down drawer
 */
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const runSearch = () => {
    const query = searchQuery.trim();
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
    setIsSearchOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  return (
    <motion.nav
      id="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2" id="brand-logo">
          <ShoppingCart className="h-6 w-6 text-orange-500" />
          <span className="text-xl font-bold tracking-wider text-gray-800">
            MODEST<span className="text-orange-500">SHOP</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden space-x-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-1 text-sm font-semibold uppercase tracking-wide transition-colors ${
                link.isActive
                  ? "text-orange-500"
                  : "text-gray-600 hover:text-orange-500"
              }`}
            >
              {link.label}
              {link.hasDropdown && <ChevronDown className="h-3 w-3" />}
            </Link>
          ))}
        </div>

        {/* Icon Group + Mobile Toggle */}
        <div className="flex items-center space-x-4 text-gray-600">
          <form
            onSubmit={handleSearchSubmit}
            className={`flex items-center overflow-hidden transition-all duration-300 ${
              isSearchOpen ? "w-40 sm:w-56" : "w-0"
            }`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              autoFocus={isSearchOpen}
              className="w-full border-b border-gray-300 bg-transparent px-1 py-1 text-sm text-gray-800 focus:border-orange-500 focus:outline-none"
            />
          </form>
          <button
            type="button"
            aria-label="Search"
            id="btn-search"
            className="transition-colors hover:text-orange-500"
            onClick={() => {
              if (isSearchOpen) {
                runSearch();
              } else {
                setIsSearchOpen(true);
              }
            }}
          >
            <Search className="h-5 w-5" />
          </button>
          <MotionLink
            href="/login"
            id="btn-login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-gray-700 transition-colors hover:border-orange-400 hover:text-orange-500 md:inline-block"
          >
            Login
          </MotionLink>
          <MotionLink
            href="/register"
            id="btn-register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-orange-600 md:inline-block"
          >
            Register
          </MotionLink>
          <button
            aria-label="Toggle menu"
            id="btn-mobile-menu"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence initial={false}>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden md:hidden"
          >
            <div className="space-y-1 border-t border-gray-100 px-6 py-4">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-2 text-sm font-semibold uppercase tracking-wide ${
                      link.isActive
                        ? "text-orange-500"
                        : "text-gray-600 hover:text-orange-500"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown className="h-3 w-3" />}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-2 flex gap-3 border-t border-gray-100 pt-3">
                <Link
                  href="/login"
                  className="flex-1 rounded-lg border border-gray-300 py-2 text-center text-sm font-semibold uppercase tracking-wide text-gray-700 hover:border-orange-400 hover:text-orange-500"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex-1 rounded-lg bg-orange-500 py-2 text-center text-sm font-semibold uppercase tracking-wide text-white hover:bg-orange-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
