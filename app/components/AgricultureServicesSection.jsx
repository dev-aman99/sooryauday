"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ── 7 Services from Image 2 & Image 3 ──
const SERVICES_DATA = [
  {
    id: "monitoring",
    title: "Aerial Crop Monitoring",
    description:
      "With drone technology, get a clear view of your entire field in minutes. Know which areas need extra care and make better farming decisions — faster and easier.",
  },
  {
    id: "spraying",
    title: "Precision Spraying",
    description:
      "Get the right amount of pesticide, herbicide, or fertilizer. Precision spraying helps you protect your fields, save costs, and grow healthier plants.",
  },
  {
    id: "soil",
    title: "Soil & Field Analysis",
    description:
      "Get to know your soil better! Check soil quality, moisture levels, and nutrients to make smarter decisions for healthier crops and better yields.",
  },
  {
    id: "pest",
    title: "Pest & Disease Detection",
    description:
      "Our advanced imaging technology helps you quickly detect unhealthy plants, so you can take action early and keep your crops safe.",
  },
  {
    id: "seeding",
    title: "Planting & Seeding",
    description:
      "Get your crops the best start with drone-powered seeding. Cover large fields quickly and evenly, ensuring every seed is placed right — saving you time and boosting your harvest.",
  },
  {
    id: "yield",
    title: "Yield Estimation",
    description:
      "Get accurate predictions on your upcoming yield and make the best use of your resources. Our AI-powered analysis helps you plan ahead and ensure nothing goes to waste.",
  },
  {
    id: "livestock",
    title: "Livestock Monitoring",
    description:
      "Keep your livestock safe and healthy with aerial surveillance. Drones help you easily track their location, check their well-being, and spot any issues early, ensuring your animals stay secure.",
  },
];



export default function AgricultureServicesSection() {
  const [activeService, setActiveService] = useState("soil");
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      gsap.fromTo(
        ".services-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".services-section",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Service cards stagger
      gsap.fromTo(
        ".service-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 85%",
            once: true,
          },
        }
      );

      // About pillars entrance
      gsap.fromTo(
        ".pillar-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".pillars-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-title"
      className="services-section relative w-full bg-white border-b border-slate-200/70"
      style={{
        paddingTop: "2.5rem",
        paddingBottom: "2.25rem",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">

        {/* ── Section Header (Theme like Image 2: #07345c Title & #0284c7 Accent) ── */}
        <div className="services-header grid grid-cols-1 lg:grid-cols-[48%_52%] gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#0284c7] mb-2.5">
              — List of Services
            </div>
            <h2
              id="services-title"
              className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] text-[#07345c] leading-[1.12]"
            >
              Discover What{" "}
              <span className="block text-[#0284c7]">We Offer</span>
            </h2>
          </div>

          <div className="lg:pr-8 xl:pr-12">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Our advanced drones take care of your fields with precision. From
              spraying crops exactly where needed to checking plant health,
              analyzing soil, and spotting pests early. With our drone technology,
              you save time, reduce costs, and grow healthier crops. Let&apos;s
              make farming easier and more efficient, together!
            </p>
          </div>
        </div>

        {/* ── 7 Service Cards Grid with Theme Ribbon Title & Clean Text (NO ICONS) ── */}
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16 pt-4">
          {SERVICES_DATA.map((service, index) => {
            const isFeatured = activeService === service.id;
            const isAlt = index % 2 === 1;

            return (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveService(service.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveService(service.id);
                  }
                }}
                className={`service-card group relative flex flex-col items-center justify-center min-h-[200px] pt-12 pb-7 px-6 rounded-[28px] bg-white cursor-pointer select-none transition-all duration-300 ${isFeatured
                  ? "border-[2.5px] border-[#0284c7] shadow-[0_20px_40px_rgba(2,132,199,0.18)] -translate-y-2 ring-2 ring-sky-300/35"
                  : "border-[2px] border-slate-200/90 shadow-[0_8px_24px_rgba(7,52,92,0.06)] hover:border-[#0284c7] hover:shadow-[0_18px_36px_rgba(2,132,199,0.14)] hover:-translate-y-1.5"
                  }`}
              >
                {/* Curved Ribbon Title (Theme matching Image 2: Deep Navy #07345c & Sky Blue #0284c7) */}
                <div className="absolute -top-[29px] left-1/2 z-10 w-[calc(100%-24px)] -translate-x-1/2">
                  <div
                    className={`relative flex h-[58px] items-center justify-center px-4 text-center shadow-md transition-colors duration-300 ${isFeatured
                      ? "bg-[#0284c7]"
                      : isAlt
                        ? "bg-[#0284c7] group-hover:bg-[#07345c]"
                        : "bg-[#07345c] group-hover:bg-[#0284c7]"
                      }`}
                    style={{
                      clipPath:
                        "polygon(8% 0, 92% 0, 100% 38%, 92% 38%, 92% 80%, 50% 100%, 8% 80%, 8% 38%, 0 38%)",
                    }}
                  >
                    <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider leading-tight text-white line-clamp-2">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Card Description Text (Icon removed per user request) */}
                <p className="text-xs sm:text-[13px] leading-[1.65] text-slate-600 text-center font-normal px-2 mt-2">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
