"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images?.length) {
    return null;
  }

  const previous = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  const getImage = (offset) =>
    images[(activeIndex + offset + images.length) % images.length];

  const specs = [
    { value: "10", unit: "M/S", label: "Max flight speed." },
    { value: "40", unit: "METERS", label: "Max flight Altitude." },
    { value: "4", unit: "METERS", label: "Spraying Width." },
    { value: "IP55", unit: "", label: "Certified against\ndust and water." },
    { value: "DGCA", unit: "", label: "Certified" },
  ];

  return (
    <div className="w-full overflow-hidden">

      {/* ── Title section (Image 2) ── */}
      <div className="px-6 pb-10 text-center sm:px-10 lg:px-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About{" "}
          <span className="font-extrabold tracking-widest text-[#1b6fce]">
            SPRAYCOPTER
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[680px] text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
          A cutting-edge agricultural drone designed to revolutionize farming
          efficiency. Enhances precision, reduces costs &amp; saves time for
          farmers.
        </p>
        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#1b6fce]" />
      </div>

      {/* ── Full-width carousel ── */}
      <div
        role="region"
        aria-label="Spraycopter image gallery"
        aria-roledescription="carousel"
        className="flex h-[clamp(260px,42vw,540px)] w-full items-stretch gap-4"
      >
        {/* Left peek */}
        <button
          type="button"
          onClick={previous}
          aria-label={`Previous image: ${getImage(-1).alt}`}
          style={{ minWidth: "clamp(60px, 11vw, 210px)" }}
          className="relative h-full shrink-0 cursor-pointer overflow-hidden rounded-r-2xl bg-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
        >
          <Image
            src={getImage(-1).src}
            alt=""
            fill
            sizes="11vw"
            className="object-cover opacity-50 grayscale"
          />
        </button>

        {/* Centre image with specs overlay + TQCert logo */}
        <figure
          key={activeIndex}
          className="product-gallery-fade-in relative h-full min-w-0 flex-1 overflow-hidden rounded-2xl bg-neutral-900"
          aria-label={`Image ${activeIndex + 1} of ${images.length}`}
        >
          <Image
            src={getImage(0).src}
            alt={getImage(0).alt}
            fill
            sizes="(min-width: 1400px) 1100px, 78vw"
            className="object-cover"
            priority
          />

          {/* Dark gradient at bottom for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* TQCert logo — top-right */}
          <div className="absolute right-3 top-3 overflow-hidden rounded-xl bg-white p-1 shadow-md sm:right-4 sm:top-4">
            <Image
              src="/partner/imgi_14_tql_logo.jpg"
              alt="TQCert — A Tata Enterprise"
              width={72}
              height={72}
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </div>

          {/* Specs row — overlaid at bottom of image (Image 1 style) */}
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-around gap-y-3 px-4 pb-5 sm:px-8 sm:pb-6">
            {specs.map((spec) => (
              <div key={spec.value + spec.unit} className="text-center">
                <p className="text-2xl font-black leading-none text-white drop-shadow sm:text-3xl lg:text-4xl">
                  {spec.value}
                  {spec.unit && (
                    <sup className="ml-0.5 text-xs font-bold tracking-wider text-white sm:text-sm">
                      {spec.unit}
                    </sup>
                  )}
                </p>
                <p className="mt-1 max-w-[120px] whitespace-pre-line text-[10px] leading-4 text-white/80 drop-shadow sm:text-xs sm:leading-5">
                  {spec.label}
                </p>
              </div>
            ))}
          </div>
        </figure>

        {/* Right peek */}
        <button
          type="button"
          onClick={next}
          aria-label={`Next image: ${getImage(1).alt}`}
          style={{ minWidth: "clamp(60px, 11vw, 210px)" }}
          className="relative h-full shrink-0 cursor-pointer overflow-hidden rounded-l-2xl bg-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
        >
          <Image
            src={getImage(1).src}
            alt=""
            fill
            sizes="11vw"
            className="object-cover opacity-50 grayscale"
          />
        </button>
      </div>

      {/* Dot indicators + arrow buttons */}
      <div className="flex items-center justify-between px-6 pt-4 sm:px-10 lg:px-16">
        <div
          role="group"
          aria-label="Choose gallery image"
          className="flex flex-1 justify-center gap-2"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to image ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-neutral-800"
                  : "w-5 bg-neutral-300 hover:bg-neutral-500"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous image"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-lg text-neutral-700 transition hover:bg-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
          >
            &#8249;
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-lg text-neutral-700 transition hover:bg-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07345c]"
          >
            &#8250;
          </button>
        </div>
      </div>
    </div>
  );
}
