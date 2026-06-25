import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, Clock, ArrowLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { BLOG_POSTS } from "@/lib/data";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for all articles at build time (Next.js App Router optimization)
export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Modest Shop",
    };
  }

  return {
    title: `${post.title} – Modest Journal`,
    description: post.excerpt,
  };
}

/**
 * BlogDetailPage – Dynamic server page component for detailed article view.
 *
 * Typography:
 * - h1: Article title
 * - h3: Dynamic section subtitles (within article content)
 * - h4: "More from Modest Journal" section header
 */
export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get other articles for bottom suggestion slider
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 py-8">
        <div className="container mx-auto max-w-4xl px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-wider text-gray-400">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
              </li>
              <li><ChevronRight className="h-3 w-3" /></li>
              <li>
                <Link href="/blog" className="hover:text-orange-500 transition-colors">Blog</Link>
              </li>
              <li><ChevronRight className="h-3 w-3" /></li>
              <li className="text-gray-800 font-bold truncate max-w-[200px]" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Back button */}
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-600 transition-colors hover:text-orange-500"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          {/* Article Wrapper */}
          <article className="bg-white border border-gray-150 p-6 md:p-10 shadow-sm">
            {/* Category Tag */}
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider px-3 py-1 mb-4 rounded-full">
              {post.category}
            </span>

            {/* Title (h1 - industry standard) */}
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl leading-tight mb-6">
              {post.title}
            </h1>

            {/* Meta bar */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-b border-gray-150 pb-6 mb-8">
              <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                <User className="h-4 w-4 text-gray-400" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gray-400" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gray-400" />
                {post.readTime}
              </span>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 mb-8 rounded">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 880px"
                className="object-cover"
              />
            </div>

            {/* Content Body */}
            <div className="prose max-w-none text-gray-700 leading-relaxed space-y-6">
              {post.content
                .split("\n\n")
                .map((paragraph, index) => {
                  const trimmed = paragraph.trim();
                  if (!trimmed) return null;

                  // Simple parser for h3 headings
                  if (trimmed.startsWith("###")) {
                    return (
                      <h3
                        key={index}
                        className="text-xl font-bold uppercase tracking-wide text-gray-900 pt-4 pb-1 border-b border-gray-100"
                      >
                        {trimmed.replace("###", "").trim()}
                      </h3>
                    );
                  }

                  // Simple parser for list items
                  if (trimmed.startsWith("*")) {
                    return (
                      <ul key={index} className="list-disc pl-6 space-y-2">
                        {trimmed
                          .split("\n")
                          .map((item, itemIdx) => (
                            <li key={itemIdx}>
                              {item.replace("*", "").trim()}
                            </li>
                          ))}
                      </ul>
                    );
                  }

                  return (
                    <p key={index} className="text-base text-gray-700">
                      {trimmed}
                    </p>
                  );
                })}
            </div>
          </article>

          {/* Suggestion Section */}
          <section className="mt-12">
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-gray-800">
              More from Modest Journal
            </h4>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {otherPosts.map((otherPost) => (
                <Link
                  key={otherPost.id}
                  href={`/blog/${otherPost.slug}`}
                  className="group flex flex-col overflow-hidden bg-white border border-gray-150 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                    <Image
                      src={otherPost.image}
                      alt={otherPost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h5 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2 text-sm leading-snug">
                      {otherPost.title}
                    </h5>
                    <span className="text-xs text-gray-400 mt-2 block">
                      {otherPost.date}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
