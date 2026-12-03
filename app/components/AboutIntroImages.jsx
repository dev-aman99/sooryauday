"use client";

import { useState } from "react";
import Image from "next/image";

export default function AboutIntroImages() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      {/* ── Overlapping Two-Image Composition (Image 1 layout) ── */}
      <div className="relative mx-auto w-full max-w-[480px] sm:max-w-[520px] lg:max-w-[540px] aspect-[4/3.8] sm:aspect-[4/3.6]">
        
        {/* Back Image (Team in Field with Helmets) */}
        <div className="relative w-[76%] aspect-[425/450] overflow-hidden rounded-2xl shadow-lg border border-slate-100/60 bg-slate-50">
          <Image
            src="/about-1.webp"
            alt="Sooryauday team in field"
            fill
            sizes="(max-width: 768px) 70vw, 420px"
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Front Overlapping Image with Play Button (Drone on Grass) */}
        <div
          onClick={() => setIsPlaying(true)}
          className="group absolute bottom-0 right-0 w-[74%] aspect-[325/280] cursor-pointer overflow-hidden rounded-2xl border-4 sm:border-6 border-white shadow-2xl z-10 bg-slate-100 transition-transform duration-300 hover:scale-[1.02]"
        >
          <Image
            src="/about-2.webp"
            alt="Sooryauday autonomous agricultural drone"
            fill
            sizes="(max-width: 768px) 65vw, 360px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            priority
          />

          {/* Soft dark vignette so play button pops */}
          <div className="absolute inset-0 bg-black/15 transition-opacity group-hover:bg-black/25" />

          {/* Centered Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Pulsing ring */}
            <span
              className="absolute h-14 w-14 sm:h-18 sm:w-18 rounded-full bg-sky-400/35 animate-ping pointer-events-none"
              aria-hidden="true"
            />
            {/* Solid white circular button with blue play triangle */}
            <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white shadow-xl transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-6 w-6 sm:h-7 sm:w-7 text-[#07345c] translate-x-0.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* ── Video Modal ── */}
      {isPlaying && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setIsPlaying(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white text-xl transition hover:bg-black/90 focus:outline-none"
              aria-label="Close video"
            >
              ✕
            </button>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/video-1.mp4"
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
