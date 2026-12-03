"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";

/* ── Pipeline data ── */
const pipeline = [
  { label: "HYDROGEN", box: "H₂" },
  { label: "FUEL CELL", box: "4 kW PEM" },
  { label: "GENERATION", box: "Power" },
  { label: "DRONE", box: "Hexacopter" },
];

/* Desktop: runs from the centre of this box to the centre of the next one. */
function HorizontalConnector({ delay = 0, visible = true }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-8 w-full -translate-y-1/2 overflow-x-clip sm:block">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-4 border-dashed border-[#2dd4bf]/60" />
      <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf]" />
      {visible && (
        <div
          className="pipe-track pipe-track-x absolute inset-0"
          style={{ animationDelay: `${delay}s` }}
        >
          <span className="pipe-dot absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf]" />
        </div>
      )}
    </div>
  );
}

/* Mobile: sits between two stacked steps and flows top to bottom. */
function VerticalConnector({ delay = 0, visible = true }) {
  return (
    <div className="pointer-events-none relative h-14 w-0 overflow-y-clip sm:hidden">
      <div className="absolute inset-y-0 left-0 -translate-x-1/2 border-l-4 border-dashed border-[#2dd4bf]/60" />
      <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf]" />
      {visible && (
        <div
          className="pipe-track pipe-track-y absolute inset-0"
          style={{ animationDelay: `${delay}s` }}
        >
          <span className="pipe-dot absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf]" />
        </div>
      )}
    </div>
  );
}

export default function HydrogenEnduranceSection() {
  const bannerRef = useRef(null);
  const pipeRef = useRef(null);
  const [bannerVis, setBannerVis] = useState(true);
  const [pipeVis, setPipeVis] = useState(true);

  useEffect(() => {
    const make = (setter) => new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setter(true); },
      { threshold: 0.1 }
    );
    const o1 = make(setBannerVis); if (bannerRef.current) o1.observe(bannerRef.current);
    const o2 = make(setPipeVis); if (pipeRef.current) o2.observe(pipeRef.current);
    return () => { o1.disconnect(); o2.disconnect(); };
  }, []);

  return (
    <div className="w-full bg-[#07204a]">
      {/* ══════════════════════════════════════════════
          BANNER — Hydrogen Endurance with Big Centred 3.7 HRS & Shifted Right Drone Image
      ══════════════════════════════════════════════ */}
      <section ref={bannerRef} className="relative overflow-hidden bg-[#07204a]">
        <div className="relative mx-auto grid h-full max-w-[1440px] items-center lg:grid-cols-[45%_55%]">

          {/* Left: Text & Big Centred 3.7 HRS */}
          <div className="flex flex-col items-start justify-center px-4 pt-10 pb-4 text-left sm:px-10 sm:pt-14 sm:pb-6 lg:px-12 lg:pt-16 lg:pb-8">
            <div className={`transition-all duration-700 ${bannerVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
              <h2 className="text-xl font-bold leading-snug text-white sm:text-3xl lg:text-[2.2rem]">
                Hydrogen endurance, 3.7 hours
              </h2>
              <p className="mt-2 max-w-md text-xs text-white/60 sm:text-sm">
                A hydrogen fuel-cell platform with an in-house stack. About 40 minutes on battery becomes 3.7 hours, refuelled in under 5 minutes.
              </p>
            </div>

            {/* Big 3.7 HRS Font, Set Centre */}
            <div
              className={`mt-6 sm:mt-8 flex items-baseline justify-start gap-3 sm:gap-5 transition-all duration-700 delay-150 ${bannerVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
            >
              <span className="text-7xl font-black leading-none text-[#00b0ff] tracking-tight drop-shadow-md sm:text-9xl lg:text-[140px] xl:text-[160px]">
                3.7
              </span>
              <span className="text-2xl font-bold tracking-[0.2em] text-[#94a3b8] sm:text-4xl lg:text-5xl xl:text-6xl">
                HRS
              </span>
            </div>
          </div>

          {/* Right — drone image shifted to right */}
          <div className="relative flex min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] items-center justify-center p-3 pt-6 pb-2 sm:p-6 sm:pb-4 lg:p-8 lg:pb-6">
            {/* Ambient glow behind the drone */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-sky-500/15 blur-3xl" />
            </div>

            <div className={`relative h-72 w-full max-w-[780px] sm:h-96 lg:h-[420px] xl:h-[480px] transition-all duration-700 delay-200 ${bannerVis ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}>
              <Image
                src="/about-removebg-preview.png"
                alt="Hydrogen-powered hexacopter drone"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-contain object-center drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          PIPELINE — Directly Under Hydrogen Banner (No dividing line, no gap)
      ══════════════════════════════════════════════ */}
      <section
        ref={pipeRef}
        className="w-full bg-[#07204a] px-4 pt-1 pb-10 sm:px-8 sm:pb-14 lg:pb-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Mobile: vertical stack · sm and up: horizontal row */}
          <div className="flex flex-col items-center sm:flex-row sm:items-start">
            {pipeline.map((step, i) => (
              <Fragment key={step.label}>
                <div className="flex min-w-0 flex-col items-center gap-3 sm:flex-1">
                  {/* Box row: the desktop connector is anchored to the box centre */}
                  <div className="relative flex w-full justify-center">
                    <div
                      className={`relative z-10 border border-[#2dd4bf] bg-[#07204a] px-5 py-2 text-center text-sm font-bold text-white transition-all duration-700 sm:px-6 sm:py-3 sm:text-lg lg:px-8 ${pipeVis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}
                      style={{ transitionDelay: `${i * 140}ms` }}
                    >
                      {step.box}
                    </div>
                    {i < pipeline.length - 1 && (
                      <HorizontalConnector delay={i * 0.6} visible={pipeVis} />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-semibold tracking-[0.18em] text-sky-400 transition-all duration-700 sm:text-xs ${pipeVis ? "opacity-100" : "opacity-0"
                      }`}
                    style={{ transitionDelay: `${i * 140 + 100}ms` }}
                  >
                    {step.label}
                  </span>
                </div>
                {i < pipeline.length - 1 && (
                  <VerticalConnector delay={i * 0.6} visible={pipeVis} />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* The track spans the connector; moving it 100% of its own size carries
           the dot from one end to the other using only transform (GPU-friendly). */
        .pipe-track {
          animation: 2.4s linear infinite both;
          will-change: transform, opacity;
        }
        .pipe-track-x { animation-name: travelX; }
        .pipe-track-y { animation-name: travelY; }
        .pipe-dot {
          box-shadow: 0 0 14px 6px #2dd4bf;
        }
        @keyframes travelX {
          0%   { transform: translateX(0);    opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes travelY {
          0%   { transform: translateY(0);    opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pipe-track { animation: none; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
