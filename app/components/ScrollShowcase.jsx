"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollShowcase({
  imageSrc = "/spraying.jpg",
  imageAlt = "Spraycopter – beginner-friendly drone operation in the field",
  label = "Intuitive and User-Friendly",
  heading = (
    <>
      Beginner&#8209;Friendly,<br />Easy to Start
    </>
  ),
}) {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const frameRef = useRef(null);   // the shrinking/expanding image frame
  const labelRef = useRef(null);   // "Intuitive and User-Friendly"
  const headingRef = useRef(null);   // "Beginner-Friendly, Easy to Start"
  const leftBlurRef = useRef(null);   // Left side blue theme blur
  const rightBlurRef = useRef(null);   // Right side blue theme blur

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Initialize starting state cleanly with GSAP for buttery-smooth interpolation
      gsap.set(labelRef.current, { opacity: 0, y: 32 });
      gsap.set(headingRef.current, { opacity: 0, y: 44 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1500",
          scrub: 1.2,
          pin: wrapperRef.current,
          anticipatePin: 1,
        },
      });

      /* ── Phase 1: image expands to full viewport ── */
      tl.to(frameRef.current, {
        width: "100%",
        height: "100vh",
        borderRadius: 0,
        ease: "power1.inOut",
        duration: 3.5,
      });

      /* Fade in left & right blue blur overlays on scroll */
      tl.to(
        [leftBlurRef.current, rightBlurRef.current],
        {
          opacity: 1,
          ease: "power1.inOut",
          duration: 2.5,
        },
        0.4
      );

      /* ── Phase 2: text glides in very smoothly with ease curve ── */
      tl.to(
        labelRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 2.2,
          ease: "power2.out",
        },
        "-=1.4"
      );

      tl.to(
        headingRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 2.6,
          ease: "power2.out",
        },
        "<0.2"
      );

      /* ── Phase 3: hold full-screen with text visible ── */
      tl.to({}, { duration: 2.2 });   // comfortable reading hold

      /* ── Phase 4: text fades out gently, image shrinks back ── */
      tl.to(
        [labelRef.current, headingRef.current],
        {
          opacity: 0,
          y: -22,
          stagger: 0.12,
          ease: "power2.in",
          duration: 1.6,
        }
      );

      /* Fade out left & right blur overlays as user scrolls out */
      tl.to(
        [leftBlurRef.current, rightBlurRef.current],
        {
          opacity: 0,
          ease: "power1.out",
          duration: 1.5,
        },
        "-=1.2"
      );

      tl.to(
        frameRef.current,
        {
          width: "84%",
          height: "76vh",
          borderRadius: 20,
          ease: "power1.inOut",
          duration: 2.8,
        },
        "-=1"
      );

      // Refresh ScrollTrigger once DOM/videos settle
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => mm.revert();
  }, []);

  return (
    /* Outer section gives the scrollable height so pin works */
    <section ref={sectionRef} className="dji-scroll-section">
      {/* This div gets pinned by ScrollTrigger */}
      <div ref={wrapperRef} className="dji-pin-wrapper">

        {/* Expanding / shrinking image frame */}
        <div ref={frameRef} className="dji-frame">

          {/* Full-bleed background photo */}
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="dji-photo"
          />

          {/* Left side blue theme blur (fades in on scroll) */}
          <div
            ref={leftBlurRef}
            aria-hidden="true"
            className="dji-blur-left"
          >
            <div className="dji-blur-glow-left" />
          </div>

          {/* Right side blue theme blur (fades in on scroll) */}
          <div
            ref={rightBlurRef}
            aria-hidden="true"
            className="dji-blur-right"
          >
            <div className="dji-blur-glow-right" />
          </div>

          {/* Centred text block */}
          <div className="dji-text-block">
            <span ref={labelRef} className="dji-label">
              {label}
            </span>
            <h2 ref={headingRef} className="dji-heading">
              {heading}
            </h2>
          </div>

        </div>
      </div>
    </section>
  );
}
