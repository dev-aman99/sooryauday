"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    id: "gis",
    title: "GIS Surveying & Mapping",
    description:
      "SAV is revolutionizing GIS Surveying & Mapping with advanced drones and GIS technology. Their innovative solutions provide accurate, real-time data, benefiting industries like agriculture, urban planning, and environmental management for better decision-making.",
    image: "/private/gis-image.webp",
  },
  {
    id: "energy",
    title: "Energy & Utilities",
    description:
      "SAV is revolutionizing energy and utilities with advanced drones, making operations safer and more efficient. Unlike manual inspections, drones provide real-time monitoring, precise data, and easy access to tough spots - cutting costs, downtime, and risks.",
    image: "/private/solor-image.webp",
  },
  {
    id: "oil-gas",
    title: "Oil & Gas",
    description:
      "SAV is revolutionizing the oil and gas industry with innovative drone technology and advanced mapping. By replacing slow, labor-intensive methods, drones deliver real-time insights, boost safety, streamline operations, and cut costs - helping companies work smarter and reduce risks.",
    image: "/private/oil-gas-image.webp",
  },
  {
    id: "security",
    title: "Industrial Security",
    description:
      "SAV is revolutionizing industrial security with advanced drone technology. Unlike traditional static cameras and human patrols, our drones offer real-time monitoring, high-resolution imaging, and wider coverage - boosting security while cutting costs.",
    image: "/private/industrial-image.webp",
  },
  {
    id: "mining",
    title: "Mining and Metals",
    description:
      "SAV is revolutionizing mining and metals with advanced drone technology, making operations safer and faster. SAV drone solutions help mining companies boost productivity, cut costs, and stay ahead with smart, sustainable technology.",
    image: "/private/minning-image.webp",
  },
];

export default function PublicSectorServicesSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Entrance animation for header ──
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // ── Staggered entrance animation for cards ──
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // ── Interactive Hover Animation on Each Card ──
      cardsRef.current.forEach((card) => {
        if (!card) return;

        const image = card.querySelector(".card-bg-image");
        const defaultTitle = card.querySelector(".card-default-title");
        const hoverOverlay = card.querySelector(".card-hover-overlay");
        const hoverBody = card.querySelector(".card-hover-body");

        // Hover Enter
        const onEnter = () => {
          gsap.to(image, {
            scale: 1.07,
            duration: 0.5,
            ease: "power2.out",
          });
          gsap.to(hoverOverlay, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(defaultTitle, {
            opacity: 0,
            y: -8,
            duration: 0.2,
            ease: "power2.in",
          });
          gsap.fromTo(
            hoverBody,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.3,
              delay: 0.05,
              ease: "power2.out",
            }
          );
        };

        // Hover Leave
        const onLeave = () => {
          gsap.to(image, {
            scale: 1,
            duration: 0.45,
            ease: "power2.out",
          });
          gsap.to(hoverOverlay, {
            opacity: 0,
            duration: 0.25,
            ease: "power2.inOut",
          });
          gsap.to(defaultTitle, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            delay: 0.05,
            ease: "power2.out",
          });
          gsap.to(hoverBody, {
            opacity: 0,
            duration: 0.2,
            ease: "power2.in",
          });
        };

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);

        card._cleanupHover = () => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });
    }, sectionRef);

    return () => {
      cardsRef.current.forEach((card) => {
        if (card && card._cleanupHover) card._cleanupHover();
      });
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#f8fafc] border-b border-slate-200/70"
      style={{
        paddingTop: "2.5rem",
        paddingBottom: "2.25rem",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* ── Section Header (Homepage Theme: #07345c Title & #0284c7 Accent) ── */}
        <div
          ref={headingRef}
          className="grid grid-cols-1 lg:grid-cols-[52%_48%] gap-6 lg:gap-12 items-end mb-14 sm:mb-16"
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#0284c7] mb-2.5">
              — Public Sector Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] text-[#07345c] leading-[1.12]">
              Drone Inspections &amp;{" "}
              <span className="block text-[#0284c7]">Public Sector Services</span>
            </h2>
          </div>
          <div className="lg:pr-8 xl:pr-12">
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl">
              Harnessing cutting-edge aerial robotics, precision sensors, and
              AI-driven spatial analytics to transform government operations,
              critical infrastructure, and national resource management.
            </p>
          </div>
        </div>

        {/* ── Uniform Cards Grid (All Cards Exactly Same Size & Left-Aligned) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {services.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-slate-200/90 bg-slate-900 shadow-[0_10px_30px_rgba(7,52,92,0.08)] transition-all duration-300 hover:border-[#0284c7] hover:shadow-[0_20px_45px_rgba(2,132,199,0.18)] hover:-translate-y-1 w-full h-[280px] sm:h-[300px] lg:h-[310px]"
            >
              {/* Background Image - Fits inside smoothly and consistently */}
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="card-bg-image object-cover object-center will-change-transform"
                />
              </div>

              {/* Default Ambient Bottom Gradient (Deep Navy Tone for Brand Cohesion) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07345c]/85 via-[#07345c]/30 to-transparent" />

              {/* ── Default View (No Hover): Image & Bold Title Only ── */}
              <div className="card-default-title pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end will-change-transform">
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                  {item.title}
                </h3>
              </div>

              {/* ── Hover View: Image 2 Design (More Transparent Glassmorphism Overlay) ── */}
              <div className="card-hover-overlay pointer-events-none absolute inset-0 bg-[#07345c]/55 backdrop-blur-[3px] opacity-0 will-change-opacity p-6 sm:p-7 flex flex-col justify-center items-start">
                <div className="card-hover-body w-full max-w-xl opacity-0 will-change-transform">
                  {/* Sky Blue Title */}
                  <h4 className="text-lg sm:text-xl font-bold text-sky-300 tracking-tight leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
                    {item.title}
                  </h4>
                  {/* Small Font Size Description */}
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-white font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
