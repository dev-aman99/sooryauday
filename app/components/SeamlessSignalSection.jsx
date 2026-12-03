"use client";

import { useState } from "react";
import Image from "next/image";

const SIGNAL_ITEMS = [
  {
    id: "remote-controller",
    title: "Large-screen remote controller",
    description:
      "Featuring a 7-inch, 1400-nit high-brightness screen, dual joysticks, and a full set of physical buttons, it supports O4 video transmission at distances of up to 2 km to meet the needs of long-range and multi-scenario operations.",
    image: "/Seamless Signal/c5ccaa096634e69a5ab80dfbff75257f.jpg.webp",
    alt: "Large-screen remote controller in field",
  },
  {
    id: "d-rtk",
    title: "D-RTK 3 AG (optional)",
    description:
      "It maintains centimeter-level positioning accuracy even without a network connection or under ionospheric interference. With PPP technology, no fixed base station is required, offering greater convenience and flexibility.",
    image: "/Seamless Signal/9d818c74d8e400b608783725017e5fe1.jpg.webp",
    alt: "D-RTK 3 AG high-precision positioning unit",
  },
  {
    id: "o4-relay",
    title: "O4 Relay (optional)",
    description:
      "If the O4 video transmission signal is interfered with and no mobile network is available, an O4 relay can be deployed to ensure smooth operations.",
    image: "/Seamless Signal/51ec7d0efc14c8e1490834620bf96bb4.jpg.webp",
    alt: "O4 Relay unit for extended transmission",
  },
];

export default function SeamlessSignalSection() {
  const [activeId, setActiveId] = useState("remote-controller");

  const currentItem =
    SIGNAL_ITEMS.find((item) => item.id === activeId) || SIGNAL_ITEMS[0];

  const toggleItem = (id) => {
    setActiveId(id);
  };

  return (
    <section className="bg-[#06183A] text-white py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        
        {/* 3-Column Layout: Left Text, Center Image, Right Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Column: Heading and Description */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-[1.15]">
              Seamless<br />signal stability
            </h2>

            <p className="mt-4 sm:mt-5 text-sm sm:text-[15px] lg:text-base text-slate-300 leading-relaxed max-w-sm">
              A reliable transmission system that keeps the signal stable for smooth operation in challenging field conditions.
            </p>
          </div>

          {/* Center Column: Active Image Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-2xl bg-slate-900/60 shadow-[0_16px_36px_rgba(0,0,0,0.4)] border border-white/10">
              <Image
                key={currentItem.image}
                src={encodeURI(currentItem.image)}
                alt={currentItem.alt}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>
          </div>

          {/* Right Column: Divider Accordion List */}
          <div className="lg:col-span-4 border-t border-white/10">
            {SIGNAL_ITEMS.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className="border-b border-white/10 py-5 sm:py-6 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className={`text-base sm:text-[17px] font-semibold leading-snug transition-colors ${
                        isOpen ? "text-white" : "text-white/80 group-hover:text-white"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180 text-sky-400" : "rotate-0 text-white/60 group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-1 text-xs sm:text-sm text-white leading-relaxed">
                      <p>{item.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
