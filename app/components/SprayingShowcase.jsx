"use client";

import { useState, useRef, useEffect } from "react";

const SPRAYING_MODES = {
  field: {
    id: "field",
    label: "Field Spraying",
    video: "/feild spraying/1.mp4",
  },
  orchard: {
    id: "orchard",
    label: "Orchard Spraying",
    video: "/feild spraying/2.mp4",
  },
};

const SPEC_STATS = [
  { value: "10", unit: "M/S", label: "Max flight speed." },
  { value: "40", unit: "METERS", label: "Max flight Altitude." },
  { value: "4", unit: "METERS", label: "Spraying Width." },
  { value: "IP55", unit: "", label: "Certified against dust and water." },
  { value: "DGCA", unit: "", label: "Certified" },
];

export default function SprayingShowcase() {
  const [activeTab, setActiveTab] = useState("orchard");
  const videoRef = useRef(null);

  const currentMode = SPRAYING_MODES[activeTab];

  // Ensure video automatically plays smoothly when switching modes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => { });
    }
  }, [activeTab]);

  return (
    <section className="bg-white pt-6 pb-12 sm:pt-8 sm:pb-16 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* Section Category Header */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-sky-500 uppercase">
            Spraying System
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            High Flow Rate &amp; Strong Penetration
          </h2>
        </div>

        {/* Top Toggle Switch Buttons */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center rounded-full bg-[#f1f2f4] p-1 sm:p-1.5 shadow-inner border border-slate-200/80">
            <button
              type="button"
              onClick={() => setActiveTab("field")}
              className={`rounded-full px-5 py-2 sm:px-7 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-900 ${
                activeTab === "field"
                  ? "bg-[#1c1c1e] text-white shadow-md scale-100"
                  : "text-sky-500 hover:text-sky-600 bg-transparent"
              }`}
            >
              Field Spraying
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("orchard")}
              className={`rounded-full px-5 py-2 sm:px-7 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-900 ${
                activeTab === "orchard"
                  ? "bg-[#1c1c1e] text-white shadow-md scale-100"
                  : "text-sky-500 hover:text-sky-600 bg-transparent"
              }`}
            >
              Orchard Spraying
            </button>
          </div>
        </div>

        {/* Video Card Container */}
        <div className="relative aspect-[16/9] min-h-[360px] sm:min-h-[460px] md:min-h-[520px] w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl bg-slate-900">
          <video
            ref={videoRef}
            key={currentMode.video}
            className="h-full w-full object-cover transition-opacity duration-500"
            src={encodeURI(currentMode.video)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src={encodeURI(currentMode.video)} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Bottom subtle gradient shadow for text readability */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          {/* Overlay Text Data / Statistics at bottom (Per Image 4) */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 py-5 sm:px-8 sm:py-8 md:py-9">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6 text-center items-end">
              {SPEC_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-end ${
                    idx === 4 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-center gap-0.5">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                      {stat.value}
                    </span>
                    {stat.unit && (
                      <span className="text-xs sm:text-sm font-bold text-white/90 tracking-wide drop-shadow-sm">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] sm:text-xs font-medium tracking-wide text-white/85 drop-shadow max-w-[170px]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
