"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const vehicles = [
  ["UAV-A", "Planned", "standby"],
  ["UAV-B", "In mission", "active"],
  ["UAV-C", "In mission", "active"],
  ["UAV-D", "Standby", "standby"],
];

const systemStatus = [
  ["Links", "88%"],
  ["Fleet", "76%"],
  ["Mission", "92%"],
];

export default function CommandCenterSection() {
  const panelRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.25 }
    );
    if (panelRef.current) obs.observe(panelRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="command-center-section relative overflow-hidden bg-[#062d50] px-0 py-2 text-white sm:px-4 lg:px-8">
      {/* Background image — centered to show command-center screens on the right */}
      <Image
        src="/Gemini_Generated_Image_yebpe5yebpe5yebp.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-left"
      />

      {/* Strong dark overlay on the left for text, fully transparent by ~45% so right image shows clearly */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,45,80,1)_0%,rgba(6,45,80,0.98)_20%,rgba(6,45,80,0.75)_38%,rgba(6,45,80,0.20)_52%,rgba(6,45,80,0.00)_62%)]" />

      <div className="relative mx-auto grid max-w-[1440px] overflow-x-hidden lg:grid-cols-[40%_60%]">

        {/* ── Left: text content ── */}
        <div className="flex min-h-[320px] flex-col justify-center px-6 py-10 sm:px-10 lg:min-h-[360px] lg:px-12" style={{ background: "linear-gradient(90deg,rgba(6,45,80,0.92) 0%,rgba(6,45,80,0.70) 60%,transparent 100%)" }}>
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            <span className="text-blue-400">Cognix</span> Command Center
          </h2>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-sky-200">
            Command & Control


          </p>
          <p className="mt-4 max-w-[380px] text-sm leading-6 text-white/85">
            A fully indigenous command centre to plan, monitor and control
            autonomous defence missions across the fleet.
          </p>
          <Link
            href="#cognix"
            className="mt-5 inline-flex h-10 w-fit items-center gap-3 bg-blue-500 px-5 text-xs font-bold text-white transition-colors hover:bg-blue-400"
          >
            EXPLORE COGNIX <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* ── Right: Mission Status panel ── */}
        <div className="relative min-h-[320px] sm:min-h-[360px]">
          <div
            ref={panelRef}
            className={`
              absolute right-4 top-4 w-[215px] border border-white/10 bg-[#080c0f]/90
              px-5 py-5 text-xs sm:right-6 sm:top-6 sm:w-[230px]
              transition-all duration-700
              ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}
            `}
          >
            {/* ── Mission Status ── */}
            <h3 className="font-bold uppercase tracking-[0.08em] text-sky-200">
              Mission Status
            </h3>

            <div className="mt-5 divide-y divide-white/10">
              {vehicles.map(([vehicle, status, state], i) => (
                <div
                  key={vehicle}
                  className={`
                    flex items-center justify-between py-3 first:pt-0 last:pb-2
                    transition-all duration-500
                    ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}
                  `}
                  style={{ transitionDelay: `${i * 100 + 200}ms` }}
                >
                  <span className="font-bold text-white">{vehicle}</span>
                  <span className="flex items-center gap-2 text-slate-400">
                    {/* Pulsing dot for active, static for standby */}
                    <span className="relative flex h-2 w-2">
                      {state === "active" ? (
                        <>
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
                        </>
                      ) : (
                        <span className="inline-flex h-2 w-2 rounded-full bg-slate-600" />
                      )}
                    </span>
                    <span className={state === "active" ? "font-bold text-white" : ""}>
                      {status}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            {/* ── System bars ── */}
            <h3 className="mt-5 font-bold uppercase tracking-[0.08em] text-sky-200">
              System
            </h3>
            <div className="mt-4 space-y-3">
              {systemStatus.map(([label, value], i) => (
                <div key={label} className="grid grid-cols-[78px_1fr] items-center gap-2">
                  <span className="font-bold uppercase text-slate-300">{label}</span>
                  <div className="h-1 overflow-hidden bg-slate-700">
                    <div
                      className="h-full bg-blue-500 transition-all duration-1000 ease-out"
                      style={{
                        width: visible ? value : "0%",
                        transitionDelay: `${i * 150 + 600}ms`,
                      }}
                    />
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
