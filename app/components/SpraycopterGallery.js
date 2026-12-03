"use client";

import { useState } from "react";
import Image from "next/image";

const galleryItems = [
  {
    src: "/spraycopter/001.webp",
    title: "Precision Aerial Crop Spraying",
    quote: "Autonomous aerial spraying ensuring uniform crop nutrition and disease protection across fields.",
  },
  {
    src: "/spraycopter/002.webp",
    title: "Field Deployment & Testing",
    quote: "Engineered for high durability, rugged terrain coverage, and long-range operational reliability.",
  },
];

export default function SpraycopterGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? galleryItems.length - 1 : prevIndex - 1
    );
  };

  const next = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === galleryItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentItem = galleryItems[currentIndex];

  return (
    <section className="bg-white px-6 pb-20 pt-10 text-slate-900 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1200px]">

        {/* ── Top Header Row ── */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Visit our gallery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-7">
              Our innovations aim to transform Agriculture, Defense, Logistics,
              and Public Services through exceptional speed, reliability, and
              sustainability. Join us as we lead the way in shaping the future of
              unmanned vehicles.
            </p>
          </div>

          {/* Navigation arrow buttons */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous gallery image"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xl font-bold text-slate-800 transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next gallery image"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xl font-bold text-slate-800 transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
            >
              →
            </button>
          </div>
        </div>

        {/* ── Main Gallery Card ── */}
        <div className="relative mt-10 overflow-hidden rounded-2xl bg-slate-100 shadow-xl sm:rounded-3xl">
          <div
            className="group relative h-[360px] w-full cursor-pointer sm:h-[480px] lg:h-[560px]"
            onClick={() => setSelectedImage(currentItem)}
          >
            <Image
              key={currentItem.src}
              src={currentItem.src}
              alt={currentItem.title}
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />

            {/* Gradient overlay for bottom quote badge */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

            {/* Bottom-left quote badge */}
            <div className="absolute bottom-6 left-6 max-w-xl rounded-xl bg-black/60 p-4 backdrop-blur-md sm:bottom-8 sm:left-8 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 sm:text-sm">
                {currentItem.title}
              </p>
              <p className="mt-1 text-sm italic text-white/95 sm:text-base">
                &ldquo;{currentItem.quote}&rdquo;
              </p>
            </div>

            {/* Index counter top right */}
            <div className="absolute right-6 top-6 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm sm:right-8 sm:top-8">
              {currentIndex + 1} / {galleryItems.length}
            </div>
          </div>
        </div>

        {/* ── Thumbnails Strip ── */}
        <div className="mt-5 flex flex-wrap gap-3 sm:gap-4">
          {galleryItems.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${item.title}`}
              className={`relative h-16 w-28 overflow-hidden rounded-lg transition-all sm:h-20 sm:w-36 ${
                currentIndex === idx
                  ? "ring-2 ring-[#07345c] ring-offset-2 ring-offset-white"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>

      </div>

      {/* ── Modal Lightbox Preview ── */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <div className="relative h-[80vh] w-full max-w-6xl">
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedImage(null)}
              className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur transition hover:bg-white/40"
            >
              ×
            </button>
            <div className="relative h-full w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

