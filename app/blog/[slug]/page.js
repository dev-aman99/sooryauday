import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  getBlogPost,
  getAllBlogSlugs,
  getNextPosts,
  getPrevAndNextPosts,
} from "../../../lib/blogData";

export async function generateStaticParams() {
  // Only pre-generate params for production static export
  // In development, dynamic route params resolve on demand to prevent Turbopack HMR auto-reload loops
  if (process.env.NODE_ENV !== "production") {
    return [];
  }
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | Sooryauday",
    };
  }

  return {
    title: `${post.title} | Sooryauday Insights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const next4Posts = getNextPosts(slug, 4);
  const { prev, next } = getPrevAndNextPosts(slug);

  return (
    <main className="min-h-screen bg-slate-50/40">
      <Header />

      {/* ── Breadcrumb & Top Navigation Bar ── */}
      <section className="mt-20 border-b border-slate-200/80 bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-4 sm:px-10 lg:px-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Link href="/" className="hover:text-[#0284c7] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#0284c7] transition-colors">
              Insights
            </Link>
            <span>/</span>
            <span className="text-slate-400">{post.category}</span>
            <span>/</span>
            <span className="truncate max-w-[260px] sm:max-w-md text-[#07345c] font-semibold">
              {post.title}
            </span>
          </nav>
        </div>
      </section>

      {/* ── Main Article Layout: Header Image, Metadata, Content & Right Sidebar ── */}
      <div className="mx-auto w-full max-w-[1440px] px-6 py-10 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

          {/* ══════════ LEFT COLUMN: Header Image, Date, Last Read, New Content ══════════ */}
          <article className="lg:col-span-8 flex flex-col">

            {/* 1. Header Image */}
            <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[460px] overflow-hidden rounded-[24px] sm:rounded-[32px] border border-slate-200 shadow-md bg-slate-900">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 68vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

              {/* Category Badge on Image */}
              <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
                <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/95 text-[#07345c] backdrop-blur-md shadow-md border border-slate-200">
                  {post.category}
                </span>
              </div>
            </div>

            {/* 2. Metadata: Below Header Image (Created Date, Last Read) */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6 pb-6 border-b border-slate-200 text-xs sm:text-sm text-slate-600">
              {/* Created Date */}
              <div className="flex items-center gap-2">
                <span className="text-base text-[#0284c7]">📅</span>
                <span className="font-semibold text-slate-700">Created:</span>
                <span className="text-slate-600">{post.date}</span>
              </div>

              {/* Last Read / Read Time */}
              <div className="flex items-center gap-2">
                <span className="text-base text-[#0284c7]">⏱️</span>
                <span className="font-semibold text-slate-700">Read Time:</span>
                <span className="text-slate-600">{post.readTime}</span>
              </div>
            </div>

            {/* 3. Main Article Title */}
            <h1 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#07345c] leading-[1.2]">
              {post.title}
            </h1>

            {/* 4. New Content Body */}
            <div className="mt-8 space-y-6 text-slate-700 leading-relaxed font-normal text-base sm:text-[17px]">
              {post.content.map((block, idx) => {
                if (block.type === "lead") {
                  return (
                    <p
                      key={idx}
                      className="text-lg sm:text-xl font-medium leading-relaxed text-slate-800 p-5 sm:p-6 rounded-2xl bg-sky-50/70 border-l-4 border-[#0284c7]"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      className="text-xl sm:text-2xl font-bold tracking-tight text-[#07345c] pt-4 border-t border-slate-100"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "paragraph") {
                  return (
                    <p key={idx} className="leading-relaxed">
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={idx}
                      className="my-6 p-6 rounded-2xl bg-[#07345c] text-white shadow-lg relative overflow-hidden"
                    >
                      <div className="relative z-10">
                        <p className="text-lg sm:text-xl font-medium italic leading-relaxed text-slate-100">
                          &ldquo;{block.text}&rdquo;
                        </p>
                        {block.cite && (
                          <cite className="block mt-3 text-xs uppercase tracking-widest text-sky-300 font-bold not-italic">
                            — {block.cite}
                          </cite>
                        )}
                      </div>
                    </blockquote>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul key={idx} className="my-4 space-y-3 pl-2">
                      {block.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[#0284c7] text-xs font-bold mt-0.5">
                            ✓
                          </span>
                          <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                return null;
              })}
            </div>
          </article>


          {/* ══════════ RIGHT SIDEBAR: Sticky Fixed like Yash Industries ══════════ */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[96px] space-y-6">

              {/* Sidebar Next 4 Blogs Card Container */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-extrabold text-[#07345c]">
                    Next 4 Blogs
                  </h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-[#0284c7]">
                    More Insights
                  </span>
                </div>

                {/* 4 Small Cards with Blog Name, Thumbnail, and Date */}
                <div className="mt-5 space-y-4">
                  {next4Posts.map((item, idx) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group flex gap-3.5 p-3 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-[#0284c7] hover:shadow-md transition-all duration-200"
                    >
                      {/* Thumbnail Image */}
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-200">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* Card Meta & Name */}
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                            {item.category}
                          </span>
                          <h4 className="mt-1 text-xs sm:text-[13px] font-bold text-[#07345c] group-hover:text-[#0284c7] line-clamp-2 leading-snug transition-colors">
                            {item.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span>{item.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

              </div>

              {/* Sidebar Commercial Drones CTA Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#072440] to-[#07345c] p-6 text-white shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                  — SOORYAUDAY AERIAL VEHICLES
                </span>
                <h4 className="mt-2 text-base font-bold leading-snug">
                  Deploy Drone Fleets for Your Operations
                </h4>
                <p className="mt-2 text-xs text-slate-200 leading-relaxed font-normal">
                  Connect with our certified aeronautical engineers to assess customized drone missions.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-white text-xs font-bold text-[#07345c] hover:bg-sky-100 transition-colors shadow"
                >
                  Partner With Us →
                </Link>
              </div>

            </div>
          </aside>

        </div>

        {/* ── Full Width Bottom Left & Right Corner Navigation ── */}
        <div className="mt-14 pt-8 border-t border-slate-200/90">
          <div className="flex flex-col sm:flex-row items-stretch justify-between gap-6">
            {/* Left Corner: Previous Article */}
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0284c7] hover:shadow-md transition-all text-left max-w-sm sm:max-w-md w-full"
              >
                <span className="text-xs font-bold text-[#0284c7] flex items-center gap-1.5 group-hover:-translate-x-1 transition-transform">
                  <span>←</span> Previous Article
                </span>
                <span className="mt-2 text-sm font-bold text-[#07345c] line-clamp-2 leading-snug">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {/* Right Corner: Next Article */}
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0284c7] hover:shadow-md transition-all text-right max-w-sm sm:max-w-md w-full sm:ml-auto"
              >
                <span className="text-xs font-bold text-[#0284c7] flex items-center justify-end gap-1.5 group-hover:translate-x-1 transition-transform">
                  Next Article <span>→</span>
                </span>
                <span className="mt-2 text-sm font-bold text-[#07345c] line-clamp-2 leading-snug">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </div>

      </div>

      <Footer />
    </main>
  );
}
