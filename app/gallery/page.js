"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../components/Header";
import Footer from "../components/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const GALLERY_ITEMS = [
  {
    id: 1,
    src: "/gallery-page/about-1.webp",
    alt: "Drone pilot training batch in field",
    span: "md:col-span-5 md:row-span-2 min-h-[420px] sm:min-h-[500px] md:h-full md:min-h-[556px]",
    priority: true,
  },
  {
    id: 2,
    src: "/gallery-page/gal-2-big.webp",
    alt: "Aerial drone photography 2",
    span: "md:col-span-7 h-[200px] sm:h-[240px] md:h-[270px]",
    priority: true,
  },
  {
    id: 3,
    src: "/gallery-page/gal-3-big.webp",
    alt: "Aerial drone photography 3",
    span: "md:col-span-7 h-[200px] sm:h-[240px] md:h-[270px]",
    priority: false,
  },
  {
    id: 4,
    src: "/gallery-page/gal-4-bg.webp",
    alt: "Aerial drone photography 4",
    span: "md:col-span-4 h-[170px] sm:h-[200px] md:h-[230px]",
    priority: false,
  },
  {
    id: 5,
    src: "/gallery-page/gal-5-big.webp",
    alt: "Aerial drone photography 5",
    span: "md:col-span-4 h-[170px] sm:h-[200px] md:h-[230px]",
    priority: false,
  },
  {
    id: 6,
    src: "/gallery-page/gal-6-big.webp",
    alt: "Aerial drone photography 6",
    span: "md:col-span-4 h-[170px] sm:h-[200px] md:h-[230px]",
    priority: false,
  },
];

export default function GalleryPage() {
  const [activeIdx, setActiveIdx] = useState(null);
  const activeIdxRef = useRef(0);
  const busyRef = useRef(false);
  const galleryRef = useRef(null);
  const lbRef = useRef(null);
  const stageRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const pointerStartRef = useRef(null);

  // Preload and decode all images into browser GPU cache upfront
  useEffect(() => {
    if (typeof window === "undefined") return;
    GALLERY_ITEMS.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Create an image element for stage
  const createSlide = (i) => {
    const im = document.createElement("img");
    im.src = GALLERY_ITEMS[i].src;
    im.alt = GALLERY_ITEMS[i].alt;
    im.className =
      "max-h-[80vh] max-w-[min(86vw,1000px)] w-auto h-auto object-contain rounded-[18px] shadow-[0_30px_80px_rgba(8,34,79,0.35)] select-none pointer-events-none";
    im.style.gridArea = "1 / 1";
    return im;
  };

  // Open Lightbox with GSAP entrance timeline
  const openLightbox = (i) => {
    activeIdxRef.current = i;
    setActiveIdx(i);
    busyRef.current = false;
    document.body.style.overflow = "hidden";

    if (!stageRef.current || !lbRef.current) return;

    stageRef.current.replaceChildren();
    const im = createSlide(i);
    stageRef.current.appendChild(im);

    const btns = [prevBtnRef.current, nextBtnRef.current, closeBtnRef.current].filter(Boolean);

    gsap
      .timeline()
      .fromTo(lbRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .fromTo(
        im,
        { scale: 0.9, y: 35, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        0.05
      )
      .fromTo(
        btns,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.08 },
        0.25
      );
  };

  // Smooth & Slow Forward / Backward Transition (No React re-rendering jank)
  const go = (dir) => {
    if (busyRef.current || !stageRef.current) return;
    busyRef.current = true;

    const nextIdx =
      (activeIdxRef.current + dir + GALLERY_ITEMS.length) %
      GALLERY_ITEMS.length;

    activeIdxRef.current = nextIdx;

    const old = stageRef.current.firstElementChild;
    const fresh = createSlide(nextIdx);
    const dist = 70 * dir;

    stageRef.current.appendChild(fresh);

    // Silky, slow, cinematic glide & cross-fade
    gsap
      .timeline({
        onComplete() {
          if (old && old.parentNode) old.remove();
          busyRef.current = false;
        },
      })
      .to(
        old,
        {
          x: -dist,
          opacity: 0,
          scale: 0.96,
          duration: 0.85,
          ease: "power2.inOut",
        },
        0
      )
      .fromTo(
        fresh,
        {
          x: dist,
          opacity: 0,
          scale: 0.96,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: "power2.out",
        },
        0.08
      );

    // Subtle gentle arrow nudge
    const arrowBtn = dir > 0 ? nextBtnRef.current : prevBtnRef.current;
    if (arrowBtn) {
      const svg = arrowBtn.querySelector("svg");
      if (svg) {
        gsap.fromTo(
          svg,
          { x: 0 },
          {
            x: 6 * dir,
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "sine.out",
          }
        );
      }
    }
  };


  // Close Lightbox with reverse GSAP animation
  const closeLightbox = () => {
    if (!lbRef.current || activeIdxRef.current === null) return;
    const btns = [prevBtnRef.current, nextBtnRef.current, closeBtnRef.current].filter(Boolean);

    gsap
      .timeline({
        onComplete() {
          document.body.style.overflow = "";
          if (stageRef.current) stageRef.current.replaceChildren();
          busyRef.current = false;
          setActiveIdx(null);
        },
      })
      .to(btns, { scale: 0, opacity: 0, duration: 0.25, stagger: 0.04 })
      .to(
        stageRef.current ? [...stageRef.current.children] : [],
        { scale: 0.9, y: 30, opacity: 0, duration: 0.35, ease: "power3.in" },
        0
      )
      .to(lbRef.current, { opacity: 0, duration: 0.3 }, 0.15);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeIdxRef.current === null || activeIdx === null) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx]);

  // Touch swipe handlers
  const handlePointerDown = (e) => {
    pointerStartRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartRef.current !== null) {
      const diff = e.clientX - pointerStartRef.current;
      if (Math.abs(diff) > 50) {
        go(diff < 0 ? 1 : -1);
      }
      pointerStartRef.current = null;
    }
  };

  // Button hover & press bounce
  useEffect(() => {
    const btns = [prevBtnRef.current, nextBtnRef.current, closeBtnRef.current].filter(Boolean);
    const cleanups = [];

    btns.forEach((b) => {
      const enter = () => gsap.to(b, { scale: 1.12, duration: 0.25, ease: "power2.out" });
      const leave = () => gsap.to(b, { scale: 1, duration: 0.25, ease: "power2.out" });
      const down = () => gsap.to(b, { scale: 0.92, duration: 0.1 });
      const up = () => gsap.to(b, { scale: 1.12, duration: 0.2, ease: "back.out(3)" });

      b.addEventListener("mouseenter", enter);
      b.addEventListener("mouseleave", leave);
      b.addEventListener("pointerdown", down);
      b.addEventListener("pointerup", up);

      cleanups.push(() => {
        b.removeEventListener("mouseenter", enter);
        b.removeEventListener("mouseleave", leave);
        b.removeEventListener("pointerdown", down);
        b.removeEventListener("pointerup", up);
      });
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  // GSAP Animations: ScrollTrigger entrance & card hover interactions
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gallery cards entrance
      gsap.from(".gallery-card", {
        y: 65,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 85%",
          once: true,
        },
      });

      // Card hover animation
      document.querySelectorAll(".gallery-card").forEach((card) => {
        const image = card.querySelector(".gallery-image");
        const arrow = card.querySelector(".gallery-arrow");

        const enter = () => {
          gsap.to(card, {
            y: -7,
            duration: 0.35,
            ease: "power2.out",
          });

          gsap.to(image, {
            scale: 1.08,
            duration: 0.7,
            ease: "power3.out",
          });

          gsap.to(arrow, {
            rotation: 45,
            scale: 1.12,
            duration: 0.35,
            ease: "power2.out",
          });
        };

        const leave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(image, {
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          });

          gsap.to(arrow, {
            rotation: 0,
            scale: 1,
            duration: 0.35,
          });
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
      });
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Header />

      <main ref={galleryRef} className="pt-20">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">

          {/* ── Hero Section ── */}
          <section className="relative grid grid-cols-1 items-end gap-8 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div className="relative z-10">
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-sky-500">
                A view beyond the ordinary / 2026
              </div>

              <h1 className="hero-title mt-3 text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-[#07345c] sm:text-6xl lg:text-[76px]">
                THE WORLD<br />
                FROM <span className="text-sky-400">ABOVE.</span>
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-8 sm:gap-10">
                <div className="hero-stat">
                  <strong className="block text-2xl sm:text-3xl font-extrabold text-[#07345c]">
                    06
                  </strong>
                  <small className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Featured stories
                  </small>
                </div>
                <div className="hero-stat">
                  <strong className="block text-2xl sm:text-3xl font-extrabold text-[#07345c]">
                    4K
                  </strong>
                  <small className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    In every frame
                  </small>
                </div>
                <div className="hero-stat">
                  <strong className="block text-2xl sm:text-3xl font-extrabold text-[#07345c]">
                    ∞
                  </strong>
                  <small className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    New perspectives
                  </small>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-start lg:items-end gap-4 mb-2">
              <p className="max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base lg:text-right">
                Explore a collection of aerial perspectives, cinematic landscapes and precision flight. Every frame tells a different story from above.
              </p>
            </div>
          </section>

          {/* ── 12-Column Asymmetric Bento Grid (with GSAP entrance & card lift) ── */}
          <section
            aria-label="Drone photography gallery"
            className="gallery-grid grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 py-6 sm:py-8 border-t border-slate-200"
          >
            {GALLERY_ITEMS.map((item, index) => (
              <article
                key={item.id}
                tabIndex={0}
                role="button"
                aria-label={`Open image ${index + 1}`}
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                className={`gallery-card group relative overflow-hidden rounded-xl sm:rounded-2xl bg-slate-950 shadow-sm cursor-pointer transition-shadow duration-300 hover:shadow-xl ${item.span}`}
              >
                {/* Background Image */}
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={item.priority}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className={`gallery-image object-cover ${item.id === 1 ? "object-top" : "object-center"}`}
                />

                {/* Circular Arrow Button */}
                <span
                  aria-hidden="true"
                  className="gallery-arrow absolute right-3 bottom-3 sm:right-4 sm:bottom-4 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white backdrop-blur-sm group-hover:bg-[#07345c] group-hover:border-[#07345c]"
                >
                  <svg
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </span>
              </article>
            ))}
          </section>


        </div>
      </main>

      {/* ── Lightbox Modal with Back & Forward GSAP Animations ── */}
      <div
        ref={lbRef}
        role="dialog"
        aria-modal="true"
        aria-label="Image viewer"
        onClick={(e) => {
          if (e.target === lbRef.current) closeLightbox();
        }}
        style={{ display: activeIdx === null ? "none" : "grid" }}
        className="fixed inset-0 z-50 place-items-center p-6 bg-slate-100/55 backdrop-blur-[14px]"
      >
        {/* Stage: Grid where both old and fresh images sit in the same cell (grid-area: 1/1) */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="stage relative grid place-items-center touch-pan-y max-w-full max-h-full cursor-grab active:cursor-grabbing"
        />

        {/* Previous Button */}
        <button
          ref={prevBtnRef}
          type="button"
          aria-label="Previous image"
          onClick={() => go(-1)}
          className="fixed z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white text-[#08224f] shadow-[0_8px_24px_rgba(8,34,79,0.22)] cursor-pointer border border-slate-200/80 transition-colors hover:bg-slate-900 hover:text-white top-auto bottom-7 left-[calc(50%-66px)] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-7"
        >
          <svg
            className="h-5 w-5 sm:h-6 sm:w-6 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          ref={nextBtnRef}
          type="button"
          aria-label="Next image"
          onClick={() => go(1)}
          className="fixed z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white text-[#08224f] shadow-[0_8px_24px_rgba(8,34,79,0.22)] cursor-pointer border border-slate-200/80 transition-colors hover:bg-slate-900 hover:text-white top-auto bottom-7 right-[calc(50%-66px)] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-7"
        >
          <svg
            className="h-5 w-5 sm:h-6 sm:w-6 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          aria-label="Close viewer"
          onClick={closeLightbox}
          className="fixed top-6 right-7 z-50 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-[#08224f] shadow-[0_8px_24px_rgba(8,34,79,0.22)] cursor-pointer border border-slate-200/80 transition-colors hover:bg-slate-900 hover:text-white"
        >
          <svg
            className="h-5 w-5 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <Footer />
    </div>
  );
}
