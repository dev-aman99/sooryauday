"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductImageCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const previousIndex = (activeIndex - 1 + slides.length) % slides.length;
  const nextIndex = (activeIndex + 1) % slides.length;

  function showSlide(index) {
    setActiveIndex(index);
  }

  return (
    <div
      role="region"
      aria-label="Spraycopter image gallery"
      aria-roledescription="carousel"
      className="mx-auto h-[clamp(240px,36vw,480px)] w-full max-w-[1350px] overflow-hidden"
    >
      <div className="flex h-full items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          aria-label={`Show previous image: ${slides[previousIndex].alt}`}
          onClick={() => showSlide(previousIndex)}
          className="relative h-full w-[clamp(36px,12vw,180px)] shrink-0 overflow-hidden rounded-xl bg-slate-400"
        >
          <Image
            src={slides[previousIndex].src}
            alt=""
            fill
            sizes="(min-width: 1024px) 180px, 12vw"
            className="object-cover opacity-50 grayscale"
          />
        </button>

        <figure
          className="relative h-full w-[min(72vw,960px)] shrink-0 overflow-hidden rounded-xl bg-neutral-900"
          aria-label={`Image ${activeIndex + 1} of ${slides.length}`}
        >
          <Image
            src={slides[activeIndex].src}
            alt={slides[activeIndex].alt}
            fill
            sizes="(min-width: 1350px) 960px, 72vw"
            className="object-cover"
          />
        </figure>

        <button
          type="button"
          aria-label={`Show next image: ${slides[nextIndex].alt}`}
          onClick={() => showSlide(nextIndex)}
          className="relative h-full w-[clamp(36px,12vw,180px)] shrink-0 overflow-hidden rounded-xl bg-slate-400"
        >
          <Image
            src={slides[nextIndex].src}
            alt=""
            fill
            sizes="(min-width: 1024px) 180px, 12vw"
            className="object-cover opacity-50 grayscale"
          />
        </button>
      </div>
    </div>
  );
}
