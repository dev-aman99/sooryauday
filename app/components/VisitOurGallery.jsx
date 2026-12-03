"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

const GALLERY_SLIDES = [
  {
    id: 1,
    src: "/spraycopter/001.webp",
    title: "Precision Aerial Crop Spraying",
    description:
      "Autonomous aerial spraying ensuring uniform crop nutrition and disease protection across fields.",
  },
  {
    id: 2,
    src: "/spraycopter-header/pro-1.webp",
    title: "Industrial Quad-Rotor Platform",
    description:
      "Engineered with IP55 dust and water resistance, rugged carbon composite frame, and high-load capabilities.",
  },
  {
    id: 3,
    src: "/spraycopter/002.webp",
    title: "Field Deployment & Testing",
    description:
      "Field-proven endurance in extreme weather, rough mountain terrain, and high-temperature environments.",
  },
  {
    id: 4,
    src: "/spraycopter-header/pro-2.webp",
    title: "Intelligent Obstacle Avoidance & Radar",
    description:
      "Multi-directional active phased array radar with millimeter-wave obstacle sensing and terrain following.",
  },
  {
    id: 5,
    src: "/spraycopter-header/pro-3.webp",
    title: "Ultra-Fast Charging System",
    description:
      "High-power intelligent flight battery supporting 9-minute ultra-fast charging for continuous operations.",
  },
];

export default function VisitOurGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const isScrollingRef = useRef(false);

  // Scroll active slide into the exact center of viewport
  const centerSlide = useCallback((index) => {
    const container = containerRef.current;
    const slide = slideRefs.current[index];
    if (container && slide) {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const containerCenter = container.offsetWidth / 2;
      container.scrollTo({
        left: slideCenter - containerCenter,
        behavior: "smooth",
      });
    }
  }, []);

  // Center the active slide when index changes
  useEffect(() => {
    centerSlide(activeIndex);
  }, [activeIndex, centerSlide]);

  // Center on initial load & handle window resize
  useEffect(() => {
    const handleResize = () => centerSlide(activeIndex);
    window.addEventListener("resize", handleResize);
    // Initial center on mount
    const timer = setTimeout(() => centerSlide(activeIndex), 100);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [activeIndex, centerSlide]);

  // Detect user swipe/scroll on touch/mouse
  const handleScroll = () => {
    const container = containerRef.current;
    if (!container || isScrollingRef.current) return;

    const containerCenter = container.scrollLeft + container.offsetWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(containerCenter - slideCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  const prevSlide = () => {
    isScrollingRef.current = true;
    const nextIdx = activeIndex === 0 ? GALLERY_SLIDES.length - 1 : activeIndex - 1;
    setActiveIndex(nextIdx);
    centerSlide(nextIdx);
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 450);
  };

  const nextSlide = () => {
    isScrollingRef.current = true;
    const nextIdx = (activeIndex + 1) % GALLERY_SLIDES.length;
    setActiveIndex(nextIdx);
    centerSlide(nextIdx);
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 450);
  };

  const currentSlide = GALLERY_SLIDES[activeIndex] || GALLERY_SLIDES[0];

  return (
    <section className="bg-white pt-8 pb-14 sm:pt-10 sm:pb-18 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Visit our gallery
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Our innovations aim to transform Agriculture, Defense, Logistics, and Public
            Services through exceptional speed, reliability, and sustainability. Join us as
            we lead the way in shaping the future of unmanned vehicles.
          </p>
        </div>

        {/* Carousel Scroll Container (Auto-centered & swipeable on mobile) */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="flex items-center overflow-x-auto no-scrollbar scroll-smooth py-4 touch-pan-x snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
        >
          {/* Spacer before first slide for perfect center alignment */}
          <div className="shrink-0 w-[8vw] sm:w-[15vw] lg:w-[22vw]" aria-hidden="true" />

          {GALLERY_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                ref={(el) => (slideRefs.current[idx] = el)}
                onClick={() => {
                  setActiveIndex(idx);
                  centerSlide(idx);
                }}
                className={`shrink-0 cursor-pointer px-2 sm:px-4 transition-all duration-500 snap-center w-[82vw] sm:w-[560px] lg:w-[720px] ${
                  isActive
                    ? "scale-100 opacity-100 z-10"
                    : "scale-[0.90] sm:scale-[0.93] opacity-40 hover:opacity-75 z-0"
                }`}
              >
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-950 shadow-xl">
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    sizes="(min-width: 1024px) 720px, (min-width: 640px) 560px, 82vw"
                    className="object-cover"
                    priority={idx <= 1}
                  />
                </div>
              </div>
            );
          })}

          {/* Spacer after last slide */}
          <div className="shrink-0 w-[8vw] sm:w-[15vw] lg:w-[22vw]" aria-hidden="true" />
        </div>

        {/* Controls & Slide Details */}
        <div className="mx-auto max-w-[720px] mt-6 sm:mt-8 px-2 sm:px-0">
          
          {/* Navigation Controls Row */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            {/* Pagination Dash Bars */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {GALLERY_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveIndex(idx);
                    centerSlide(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1 sm:h-1.5 transition-all duration-300 rounded-full ${
                    idx === activeIndex
                      ? "w-7 sm:w-9 bg-slate-900"
                      : "w-4 sm:w-5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            {/* Circular Arrow Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Active Item Details */}
          <div className="mt-4 transition-all duration-300 min-h-[60px]">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              {currentSlide.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl">
              {currentSlide.description}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
