"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKFLOW_STEPS = [
  {
    step: "01",
    tag: "DETECT",
    title: "Consultation & Needs Assessment",
    description:
      "The provider visits the farmer to understand their problems, such as crop health, water supply, and pest issues.",
    nodeX: 93.3,
    nodeY: 38,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    step: "02",
    tag: "PLAN",
    title: "Pre-flight Planning & Mapping",
    description:
      "We carefully study the farm using satellite images. Accordingly, we create flight routes to ensure smooth and accurate drone operations.",
    nodeX: 296,
    nodeY: 72,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
        <line x1="8" y1="2" x2="8" y2="18" />
        <line x1="16" y1="6" x2="16" y2="22" />
      </svg>
    ),
  },
  {
    step: "03",
    tag: "COLLECT",
    title: "Data Collection",
    description:
      "The drone moves over the farm, taking pictures and checking moisture levels to monitor how healthy the crops are.",
    nodeX: 498.7,
    nodeY: 30,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
      </svg>
    ),
  },
  {
    step: "04",
    tag: "ANALYZE",
    title: "Data Processing & Analysis",
    description:
      "We analyze the data to develop clear maps and reports that help farmers understand their crop health, irrigation and any pest.",
    nodeX: 701.3,
    nodeY: 76,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    step: "05",
    tag: "PRESCRIBE",
    title: "Actionable Recommendations",
    description:
      "The provider checks the data and suggests steps to improve crop health, manage water better, and apply right treatments.",
    nodeX: 904,
    nodeY: 42,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    step: "06",
    tag: "TRACE",
    title: "Ongoing Monitoring & Support",
    description:
      "Regular follow-up drone flights track crop growth and offer helpful advice for better farm management.",
    nodeX: 1106.7,
    nodeY: 65,
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function AgricultureWorkflowSection() {
  const [selectedStep, setSelectedStep] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
      gsap.fromTo(
        ".workflow-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".workflow-section",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Cards entrance animation with clearProps to prevent stuck opacity
      gsap.fromTo(
        ".workflow-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".workflow-cards-track",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Wavy connecting path reveal animation
      gsap.fromTo(
        ".workflow-path",
        { strokeDashoffset: 1300 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".workflow-cards-track",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Waypoint nodes pop in (animating inner target, keeping outer group translation anchored)
      gsap.fromTo(
        ".workflow-node-target",
        { scale: 0, opacity: 0, transformOrigin: "0px 0px" },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "back.out(2)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".workflow-cards-track",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-labelledby="workflow-title"
      className="workflow-section relative w-full overflow-hidden bg-white"
      style={{
        paddingTop: "2.5rem",
        paddingBottom: "1.5rem",
      }}
    >
      {/* ── Keyframe styles for continuous blinking pulse effects ── */}
      <style>{`
        @keyframes workflowPing {
          0% {
            transform: scale(0.7);
            opacity: 0.95;
          }
          65% {
            transform: scale(2.3);
            opacity: 0.28;
          }
          100% {
            transform: scale(3.2);
            opacity: 0;
          }
        }

        @keyframes workflowGlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.92);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.22);
          }
        }

        @keyframes cardLedPulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.85);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* ── Section Header ── */}
        <header className="workflow-header text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#0284c7] mb-2.5">
            — Process Workflow —
          </div>

          <h2
            id="workflow-title"
            className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.035em] text-[#07345c] leading-[1.14]"
          >
            From Detection{" "}
            <span className="inline text-[#0284c7]">To Traceability</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            One connected workflow that turns farm intelligence into precise
            action and verified results.
          </p>
        </header>

        {/* ── Workflow Horizontal Track ── */}
        <div className="overflow-x-auto no-scrollbar pt-6 sm:pt-8 pb-6 sm:pb-8 px-2 sm:px-3">
          <div className="workflow-cards-track min-w-[1080px] xl:min-w-full">
            {/* 6 Connected Cards with Interactive Click Selection */}
            <div className="grid grid-cols-6 gap-4 relative z-10">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isSelected = selectedStep === step.step;
                return (
                  <article
                    key={step.step}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setSelectedStep(isSelected ? null : step.step)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedStep(isSelected ? null : step.step);
                      }
                    }}
                    className={`workflow-card group relative flex flex-col justify-between bg-white rounded-2xl p-4 sm:p-5 cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5 ${isSelected
                        ? "border-2 border-[#07345c] shadow-[0_16px_36px_rgba(7,52,92,0.18)] -translate-y-1.5 ring-2 ring-sky-300/35"
                        : "border border-slate-200/90 shadow-[0_4px_20px_rgba(7,52,92,0.05)] hover:shadow-[0_14px_30px_rgba(7,52,92,0.12)] hover:border-[#07345c]/40"
                      }`}
                  >
                    <div>
                      {/* Top Row: Icon + Big Step Watermark Number */}
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors border ${isSelected
                              ? "bg-[#07345c] border-[#07345c] text-white [&>svg]:text-white"
                              : "bg-sky-50 border-sky-100 group-hover:bg-[#07345c] group-hover:border-[#07345c] [&>svg]:group-hover:text-white"
                            }`}
                        >
                          {step.icon}
                        </div>
                        <span
                          className={`text-4xl sm:text-5xl font-black transition-colors select-none leading-none ${isSelected
                              ? "text-[#07345c]/35"
                              : "text-[#07345c]/10 group-hover:text-[#07345c]/25"
                            }`}
                        >
                          {step.step}
                        </span>
                      </div>

                      {/* Step Tag with Live Blinking Status Indicator on Every Step */}
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span
                          className="w-2 h-2 rounded-full inline-block shrink-0 transition-colors"
                          style={{
                            backgroundColor: isSelected ? "#07345c" : "#0284c7",
                            animation: "cardLedPulse 1.8s ease-in-out infinite",
                            animationDelay: `${idx * 0.3}s`,
                            boxShadow: isSelected
                              ? "0 0 8px rgba(7,52,92,0.9)"
                              : "0 0 6px rgba(2,132,199,0.7)",
                          }}
                        />
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#07345c]">
                          {step.tag}
                        </span>
                      </div>

                      {/* Step Title */}
                      <h3 className="text-[13.5px] sm:text-sm font-bold text-[#07345c] leading-snug tracking-tight mb-2 min-h-[38px] flex items-center">
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p className="text-[11px] sm:text-[11.5px] text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Connecting Vertical Stems, Wavy Line & Milestone Nodes */}
            <div className="relative w-full -mt-0.5">
              <svg
                className="w-full h-auto overflow-visible select-none"
                viewBox="0 0 1200 125"
                fill="none"
              >
                <defs>
                  {/* Homepage Aerospace Theme Gradient */}
                  <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#07131e" />
                    <stop offset="35%" stopColor="#07345c" />
                    <stop offset="70%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>

                  <filter id="nodeGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="5.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Vertical Connector Stems from Card Bottom to Node */}
                {WORKFLOW_STEPS.map((step) => {
                  const isSelected = selectedStep === step.step;
                  return (
                    <line
                      key={`stem-${step.step}`}
                      x1={step.nodeX}
                      y1={0}
                      x2={step.nodeX}
                      y2={step.nodeY}
                      stroke={isSelected ? "#07345c" : "#cbd5e1"}
                      strokeWidth={isSelected ? 2.4 : 1.5}
                      className="transition-colors duration-300"
                    />
                  );
                })}

                {/* Continuous Smooth Organic Wavy Timeline Path */}
                <path
                  className="workflow-path"
                  d="M 15 58 C 45 54, 68 39, 93.3 38 C 160 35, 230 73, 296 72 C 362 71, 432 30, 498.7 30 C 565 30, 635 77, 701.3 76 C 768 75, 838 42, 904 42 C 970 42, 1040 65, 1106.7 65 C 1140 65, 1170 72, 1195 74"
                  stroke="url(#timelineGradient)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  style={{ strokeDasharray: 1300, strokeDashoffset: 0 }}
                />

                {/* 6 Milestone Big Nodes with Number inside (matching user screenshot) */}
                {WORKFLOW_STEPS.map((step, idx) => {
                  const isSelected = selectedStep === step.step;
                  const glowColor = isSelected ? "#38bdf8" : "#60a5fa";

                  return (
                    <g
                      key={`node-anchor-${step.step}`}
                      transform={`translate(${step.nodeX}, ${step.nodeY})`}
                    >
                      {/* Outer G has FIXED transform that GSAP never touches! */}
                      <g
                        className="workflow-node-target cursor-pointer"
                        onClick={() =>
                          setSelectedStep(isSelected ? null : step.step)
                        }
                      >
                        {/* 1. Radar Ping Wave */}
                        <circle
                          cx="0"
                          cy="0"
                          r="22"
                          fill="none"
                          stroke={isSelected ? "#07345c" : "#0284c7"}
                          strokeWidth="1.8"
                          style={{
                            animation: "workflowPing 2.4s cubic-bezier(0, 0.2, 0.8, 1) infinite",
                            animationDelay: `${idx * 0.4}s`,
                            transformOrigin: "0px 0px",
                          }}
                        />

                        {/* 2. Soft Breathing Glow Halo */}
                        <circle
                          cx="0"
                          cy="0"
                          r={isSelected ? 28 : 24}
                          fill={glowColor}
                          fillOpacity={isSelected ? 0.45 : 0.25}
                          filter="url(#nodeGlow)"
                          style={{
                            animation: "workflowGlow 2.4s ease-in-out infinite",
                            animationDelay: `${idx * 0.4}s`,
                            transformOrigin: "0px 0px",
                          }}
                        />

                        {/* 3. Big Milestone Circle */}
                        <circle
                          cx="0"
                          cy="0"
                          r={isSelected ? 20 : 18}
                          fill="#ffffff"
                          stroke={isSelected ? "#07345c" : "#38bdf8"}
                          strokeWidth={isSelected ? 2.8 : 2.2}
                          className="transition-all duration-300 drop-shadow-sm"
                        />

                        {/* 4. Bold Step Number inside Circle */}
                        <text
                          x="0"
                          y="0"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#07345c"
                          fontSize="12"
                          fontWeight="800"
                          className="select-none font-bold tracking-tight pointer-events-none"
                        >
                          {step.step}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
