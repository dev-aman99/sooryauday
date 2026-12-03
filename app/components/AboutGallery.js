"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const galleryImages = [
  { src: "/gallery/pic01.webp", alt: "Drone spraying crops in a field" },
  { src: "/gallery/pic03.webp", alt: "Sooryauday team with an agricultural drone" },
  { src: "/gallery/pic04.webp", alt: "Agricultural drone on a field" },
];

export default function AboutGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setSelectedImage(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  function openImage(image) {
    setSelectedImage(image);
  }

  function closeImage() {
    setSelectedImage(null);
  }

  return (
    <section className="bg-[#061b30] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-16">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-5 sm:grid-cols-[1fr_1.2fr] sm:items-center sm:gap-8">
          <div>
            <div className="mb-3 h-1 w-10 bg-sky-300" />
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Visit our gallery
            </h2>
          </div>
          <p className="border-l border-white/60 pl-5 text-sm leading-6 text-white/90">
            Our innovations aim to transform Agriculture, Defence, Logistics,
            and Public Services through exceptional speed, reliability, and
            sustainability. Join us as we lead the way in shaping the future of
            unmanned vehicles.
          </p>
        </div>

        <div id="gallery-images" className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {galleryImages.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => openImage(image)}
              aria-label={`Open image: ${image.alt}`}
              className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-black/40 text-left border border-white/10 transition-colors hover:border-white/25"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-contain p-1 sm:p-1.5 transition-transform duration-300 hover:scale-105"
              />
            </button>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <a
            href="#gallery-images"
            className="inline-flex h-11 items-center justify-center bg-[#07345c] px-8 text-sm font-bold text-white transition-colors hover:bg-[#0a477b]"
          >
            View gallery
          </a>
        </div>
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/90 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeImage();
          }}
        >
          <div className="relative h-[80vh] w-full max-w-6xl">
            <button
              type="button"
              aria-label="Close image preview"
              onClick={closeImage}
              className="absolute right-0 top-0 z-10 flex h-10 w-10 items-center justify-center bg-[#07345c] text-2xl text-white transition-colors hover:bg-[#0a477b]"
            >
              ×
            </button>
            <div className="relative h-full w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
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
