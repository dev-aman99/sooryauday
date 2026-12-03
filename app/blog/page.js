"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CATEGORIES, BLOG_POSTS } from "../../lib/blogData";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All Articles" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* ── Insights Hero Banner ── */}
      <section className="relative mt-20 w-full overflow-hidden bg-[#001a32]">

        <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[350px]">

          {/* Full Background Agriculture Drone Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/about-banner.webp"
              alt="Commercial drone flying over a landscape"
              fill
              priority
              sizes="100vw"
              quality={100}
              className="object-cover object-[center_55%] scale-110 translate-x-[4%]"
            />
          </div>

          {/* Left Navy Panel + Text + Decorative Waves */}
          <svg
            viewBox="0 0 530 350"
            preserveAspectRatio="none"
            className="absolute inset-0 z-10 h-full w-[46%] pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="bannerNavy" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00182f" />
                <stop offset="100%" stopColor="#00213c" />
              </linearGradient>

              <clipPath id="bannerClip">
                <path d="M0 0 H530 L407 350 H0 Z" />
              </clipPath>
            </defs>

            {/* Dark Navy Angled Background */}
            <path
              d="M0 0 H530 L407 350 H0 Z"
              fill="url(#bannerNavy)"
            />

            <g clipPath="url(#bannerClip)">

              {/* Blue Vertical Accent */}
              <rect
                x="53"
                y="76"
                width="6"
                height="19"
                rx="1"
                fill="#0ea5e9"
              />

              {/* Brand Name */}
              <text
                x="75"
                y="91"
                fill="#ffffff"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2.5"
                fontFamily="Arial, sans-serif"
              >
                SOORYAUDAY AERIAL VEHICLES
              </text>

              {/* Main Heading */}
              <text
                x="53"
                y="166"
                fill="#ffffff"
                fontSize="65"
                fontWeight="800"
                letterSpacing="-2"
                fontFamily="Arial, sans-serif"
              >
                Insights
              </text>

              {/* Subtitle */}
              <text
                x="54"
                y="210"
                fill="#ffffff"
                fontSize="17"
                fontWeight="400"
                fontFamily="Arial, sans-serif"
              >
                The latest in commercial drone technology
              </text>

              {/* Bottom Decorative Curved Lines */}
              <g
                fill="none"
                stroke="#0879c9"
                strokeWidth="1.5"
              >
                <path d="M-50 245 C75 235 115 280 205 318 S350 355 470 345" opacity=".35" />
                <path d="M-50 253 C75 243 115 288 205 326 S350 363 470 353" opacity=".40" />
                <path d="M-50 261 C75 251 115 296 205 334 S350 371 470 361" opacity=".45" />
                <path d="M-50 269 C75 259 115 304 205 342 S350 379 470 369" opacity=".50" />
                <path d="M-50 277 C75 267 115 312 205 350 S350 387 470 377" opacity=".55" />
                <path d="M-50 285 C75 275 115 320 205 358 S350 395 470 385" opacity=".60" />
                <path d="M-50 293 C75 283 115 328 205 366 S350 403 470 393" opacity=".65" />
              </g>

            </g>
          </svg>

        </div>
      </section>

      {/* ── Featured Blog Spotlight (Image 2) ── */}
      {selectedCategory === "All Articles" && !searchQuery && (
        <section className="w-full pt-10 pb-4 sm:pt-14 sm:pb-6 bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Left Column: Rounded Image */}
                <div className="relative lg:col-span-6 h-64 sm:h-72 lg:h-[340px] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Right Column: Editorial Copy */}
                <div className="lg:col-span-6 flex flex-col justify-center py-2 sm:py-4 pr-2 lg:pr-6">
                  <span className="text-xs sm:text-[13px] font-bold text-[#1d63ed] tracking-wider uppercase">
                    FEATURED ARTICLE
                  </span>

                  <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#071b30] leading-tight group-hover:text-[#1d63ed] transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-4 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-600 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-6 sm:mt-8">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#1d63ed] hover:bg-blue-700 text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-all group-hover:shadow-md">
                      Read story <span>→</span>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ── Latest Articles + Filters & Search + Grid (Image 3) ── */}
      <section className="w-full pt-4 pb-16 sm:pt-6 sm:pb-24 bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {/* Section Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight text-[#071b30] mb-6">
            Latest Articles
          </h2>

          {/* Filters & Search in One Clean Row */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-2 border-b border-slate-100">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#1d63ed] text-white shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Right side: Separator + Search Input */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:block h-6 w-px bg-slate-200" />
              <div className="relative w-full lg:w-72">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-9 text-xs sm:text-sm rounded-full bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1d63ed] focus:ring-2 focus:ring-[#1d63ed]/20 transition-all"
                />
                <span className="absolute left-3 top-2.5 text-slate-400 pointer-events-none text-xs">
                  🔍
                </span>
              </div>
            </div>
          </div>

          {/* 3-Column Articles Grid */}
          <div className="mt-8 sm:mt-10">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-base font-semibold text-slate-600">
                  No articles found matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("All Articles");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-5 py-2 text-xs font-bold text-white bg-[#1d63ed] rounded-full hover:bg-blue-700 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-[#1d63ed] hover:shadow-xl hover:-translate-y-1"
                  >
                    {/* Card Thumbnail Image */}
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Floating Category Pill on Top-Left */}
                      <div className="absolute top-3.5 left-3.5">
                        <span className="inline-block px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-white text-slate-800 shadow-sm border border-slate-100">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body (Matching Image 1) */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Title */}
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#071b30] group-hover:text-[#1d63ed] transition-colors leading-snug">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-slate-600 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Card Footer: Left-aligned Read story → */}
                      <div className="mt-6 flex items-center justify-start text-xs sm:text-sm">
                        <span className="font-bold text-[#1d63ed] group-hover:text-blue-700 transition-colors inline-flex items-center gap-1.5">
                          Read story <span>→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Newsletter / Stay Updated CTA ── */}
      <section className="relative w-full min-h-[210px] overflow-hidden bg-[#00345f] py-6 sm:py-7 text-white">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="newsletterBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00294d" />
              <stop offset="50%" stopColor="#064777" />
              <stop offset="100%" stopColor="#00284b" />
            </linearGradient>

            <radialGradient id="newsletterGlow" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#0875c9" stopOpacity=".16" />
              <stop offset="100%" stopColor="#00345f" stopOpacity="0" />
            </radialGradient>

            <pattern
              id="particleDots"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.15" fill="#38bdf8" />
            </pattern>

            {/* Left wave shape */}
            <clipPath id="leftParticleClip">
              <path d="
                M0 105
                C130 100 210 125 310 165
                C365 185 420 205 500 220
                L0 220 Z
              " />
            </clipPath>

            {/* Right wave shape */}
            <clipPath id="rightParticleClip">
              <path d="
                M780 220
                C950 180 1090 105 1220 65
                C1310 38 1380 32 1440 28
                L1440 220 Z
              " />
            </clipPath>

          </defs>

          {/* Base background */}
          <rect width="1440" height="220" fill="url(#newsletterBg)" />
          <rect width="1440" height="220" fill="url(#newsletterGlow)" />

          {/* Left dotted particle wave */}
          <g clipPath="url(#leftParticleClip)">
            <rect
              width="520"
              height="220"
              fill="url(#particleDots)"
              opacity=".9"
            />

            <path
              d="M-30 115 C120 95 235 125 360 190 C420 220 470 225 530 230"
              stroke="#075184"
              strokeWidth="1.5"
              opacity=".75"
              fill="none"
            />
          </g>

          {/* Right dotted particle wave */}
          <g clipPath="url(#rightParticleClip)">
            <rect
              x="760"
              y="0"
              width="680"
              height="220"
              fill="url(#particleDots)"
              opacity=".95"
            />

            <path
              d="M760 225 C950 180 1110 100 1260 55 C1340 30 1400 25 1460 20"
              stroke="#075184"
              strokeWidth="1.5"
              opacity=".75"
              fill="none"
            />
          </g>
        </svg>

        {/* Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 text-center">
          <div className="max-w-2xl mx-auto">
            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Stay Ahead of Aerial Innovation
            </h2>

            {/* Subtitle */}
            <p className="mt-1.5 sm:mt-2 text-sm text-slate-100/95 leading-snug font-normal max-w-xl mx-auto">
              Subscribe to get the latest case studies, regulatory updates,
              <br className="hidden sm:inline" />{" "}
              and commercial drone technology breakthroughs delivered to your inbox.
            </p>

            {/* Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing to Sooryauday Insights!");
              }}
              className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-[486px] mx-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your corporate email..."
                className="w-full sm:flex-1 px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/45 text-white placeholder-slate-300 focus:outline-none focus:border-sky-300 focus:bg-white/[0.1] focus:ring-2 focus:ring-sky-300/20 transition-all text-xs sm:text-sm backdrop-blur-sm"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#0877f9] hover:bg-blue-600 text-white transition-all shrink-0 shadow-lg shadow-blue-600/30 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
