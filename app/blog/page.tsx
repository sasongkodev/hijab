import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog – Modest Journal | Modest Shop",
  description:
    "Read the latest modest fashion guides, hijab styling tips, fabric care tutorials, and seasonal modest wear trends on Modest Journal.",
};

/**
 * BlogPage – Server component listing all blog articles.
 *
 * Typography hierarchy:
 * - h1: Page title ("Modest Journal")
 * - h3: Article card headings
 */
export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        {/* Banner Section */}
        <section className="bg-orange-50 py-16 text-center border-b border-orange-100">
          <div className="container mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-wider text-orange-600/80">
              <ol className="flex items-center justify-center space-x-2">
                <li>
                  <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>/</li>
                <li className="font-bold">Blog</li>
              </ol>
            </nav>
            <h1 className="text-4xl font-extrabold uppercase tracking-wider text-gray-950 md:text-5xl">
              Modest Journal
            </h1>
            <p className="mt-2 text-sm text-gray-600 max-w-lg mx-auto">
              Your styling guide, product care tutorials, and insights into the global modest fashion movement.
            </p>
          </div>
        </section>

        {/* Blog Grid Section */}
        <section className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                id={post.id}
                className="flex flex-col overflow-hidden bg-white border border-gray-150 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                {/* Article Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-102"
                  />
                  {/* Category Badge */}
                  <span className="absolute left-4 top-4 bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {post.category}
                  </span>
                </div>

                {/* Article Info */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Meta Tags */}
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Heading (h3 - industry standard) */}
                  <h3 className="mb-3 text-lg font-bold text-gray-900 transition-colors hover:text-orange-500">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-500">
                    {post.excerpt}
                  </p>

                  {/* Author & CTA */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-600">
                      <User className="h-3.5 w-3.5 text-gray-400" />
                      {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-orange-500 transition-colors hover:text-orange-600"
                    >
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
