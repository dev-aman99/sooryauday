"use client";

import { useState, useRef } from "react";
import Image from "next/image";

const GALLERY_IMAGES = [
  { id: 1, src: "/spraycopter/001.webp", alt: "Spraycopter field operation" },
  { id: 2, src: "/spraycopter/002.webp", alt: "Spraycopter field testing" },
  { id: 3, src: "/spraycopter-header/pro-1.webp", alt: "Spraycopter quad-rotor airframe" },
  { id: 4, src: "/spraycopter-header/pro-2.webp", alt: "Spraycopter RTK avionics" },
  { id: 5, src: "/spraycopter-header/pro-3.webp", alt: "Spraycopter intelligent battery" },
  { id: 6, src: "/spraycopter-header/pro-4.webp", alt: "Spraycopter mist nozzles and pump" },
];

export default function ProductCardGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth / 2;
      scrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth / 2;
      scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-sky-500 uppercase">
              Gallery Showcase
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Spraycopter in Action
            </h2>
          </div>

          {/* Navigation Arrow Buttons */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Scroll left"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll right"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Single Row Horizontal Scroll (Shows exactly 2 images per row) */}
        <div
          ref={scrollRef}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="flex overflow-x-auto no-scrollbar scroll-smooth gap-3 sm:gap-6 touch-pan-x snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_IMAGES.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="w-[calc(50%-6px)] sm:w-[calc(50%-12px)] shrink-0 snap-start aspect-[16/10] sm:aspect-[16/9] relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 640px) 50vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-xs sm:text-sm font-semibold text-white bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  View Full
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white text-xl transition hover:bg-black/90 focus:outline-none"
              aria-label="Close modal"
            >
              ✕
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
