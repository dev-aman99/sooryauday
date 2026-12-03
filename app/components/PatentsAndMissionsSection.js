"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ── Categories with patent counts and descriptions ── */
const patentCategories = [
  { name: "Hydrogen & Energy", count: 8, desc: "Storage, refuelling, thermal, energy management" },
  { name: "Swarm & Collaborative UAVs", count: 5, desc: "CCA teaming, mesh networks, self-healing autonomy" },
  { name: "HAPS", count: 4, desc: "Stratospheric platforms, docking, coordination" },
  { name: "Payloads & Mechanical", count: 4, desc: "Rescue payloads, transmission, release systems" },
  { name: "Defence, EW & Navigation", count: 4, desc: "Terrain-aided navigation, EW, deployment" },
  { name: "Agriculture, Wildlife & Inspection", count: 3, desc: "Precision spraying, acoustic census, runway FOD" },
  { name: "Logistics", count: 2, desc: "Coordinated fleets, heavy-lift with mesh comms" },
  { name: "Marine & Ground Robotics", count: 2, desc: "Precision spraying, acoustic census, runway FOD" },
];

/* Node counts per position clockwise from top: 8, 5, 4, 4, 4, 3, 2, 2 */
const nodeValues = [8, 5, 4, 4, 4, 3, 2, 2];

const industries = [
  { 
    title: "Agriculture", 
    desc: "Precision spraying for farmers, co-operatives and service operators.", 
    image: "/agriculture.png" 
  },
  { 
    title: "Defence", 
    desc: "Surveillance and tactical operations.", 
    image: "/defence.png" 
  },
  { 
    title: "Survey & Mapping", 
    desc: "ISR, surveillance and navigation resilience for armed forces and security agencies.", 
    image: "/survey.png" 
  },
  { 
    title: "Infrastructure", 
    desc: "Border, perimeter, powerline and pipeline inspection.", 
    image: "/infrastructure.png" 
  },
  { 
    title: "Logistics", 
    desc: "Last-mile delivery in difficult terrain.", 
    image: "/logictics.png" 
  },
  { 
    title: "Emergency Response", 
    desc: "Persistent observation and rapid situational awareness..", 
    image: "/emergency.png" 
  },
];

/* ── Animated counter ── */
function Counter({ target, visible }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [visible, target]);
  return <>{count}</>;
}

/* ── Accordion row in Blue Theme ── */
function AccordionItem({ cat, index, visible, isActive, onSelect }) {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    setOpen((prev) => !prev);
    onSelect(index);
  };

  return (
    <li
      className={`transition-all duration-500 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
      style={{ transitionDelay: `${(index + 1) * 50 + 200}ms` }}
    >
      <button
        onClick={toggle}
        className={`group flex w-full items-center justify-between border-b border-slate-200/80 py-3.5 text-left text-sm font-semibold transition-colors ${isActive ? "text-sky-600" : "text-[#07345c] hover:text-sky-600"}`}
      >
        <span className="flex items-center gap-2.5">
          <span className="text-[10px] text-sky-500 transition-transform group-hover:scale-125">
            ▶
          </span>
          <span className={isActive ? "font-bold text-sky-600" : "text-[#07345c]"}>{cat.name}</span>
        </span>
        <span
          className={`text-sm font-bold text-sky-500 transition-transform duration-300 ${open ? "rotate-90 text-sky-600" : "text-sky-400"}`}
        >
          ›
        </span>
      </button>

      {/* Dropdown content */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-48 py-3" : "max-h-0"}`}
      >
        <div className="flex items-start gap-3 rounded-lg bg-sky-50/65 p-3.5 border border-sky-100">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white shadow-xs">
            {cat.count}
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              {cat.count} Patents Filed
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">{cat.desc}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

/* ── Patent Wheel SVG in Blue Theme ── */
function PatentWheel({ visible, activeIndex, onNodeClick }) {
  const cx = 110, cy = 110, outerR = 92, innerR = 56, nodeR = 15;

  const activeAngle = (activeIndex * 360) / 8 - 90;
  const activeRad = (activeAngle * Math.PI) / 180;
  const activeNx = cx + outerR * Math.cos(activeRad);
  const activeNy = cy + outerR * Math.sin(activeRad);

  return (
    <div className="relative h-60 w-60 sm:h-72 sm:w-72">
      <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full">
        <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="6 5" />
        <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#f0f9ff" strokeWidth="1.5" />

        {/* Inactive background lines */}
        {nodeValues.map((_, i) => {
          const angle = (i * 360) / 8 - 90;
          const rad = (angle * Math.PI) / 180;
          const nx = cx + outerR * Math.cos(rad);
          const ny = cy + outerR * Math.sin(rad);

          return (
            <line
              key={`bg-line-${i}`}
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          );
        })}

        {/* Active Animated Pointer Line */}
        <line
          x1={cx}
          y1={cy}
          x2={activeNx}
          y2={activeNy}
          stroke="#0284c7"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="transition-all duration-300 ease-out"
        />

        {/* Active Node Outer Halo */}
        <circle
          cx={activeNx}
          cy={activeNy}
          r={nodeR + 5}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2"
          opacity="0.65"
          className="transition-all duration-300 ease-out"
        />

        {/* All Circular Nodes */}
        {nodeValues.map((val, i) => {
          const angle = (i * 360) / 8 - 90;
          const rad = (angle * Math.PI) / 180;
          const nx = cx + outerR * Math.cos(rad);
          const ny = cy + outerR * Math.sin(rad);
          const isActive = i === activeIndex;

          return (
            <g key={i} style={{ cursor: "pointer" }} onClick={() => onNodeClick(i)}>
              <circle
                cx={nx}
                cy={ny}
                r={nodeR}
                fill={isActive ? "#0284c7" : "#ffffff"}
                stroke={isActive ? "#0369a1" : "#cbd5e1"}
                strokeWidth={isActive ? "2" : "1.5"}
                className="transition-all duration-300 shadow-xs"
              />
              <text
                x={nx}
                y={ny}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isActive ? "#ffffff" : "#07345c"}
                fontSize="11"
                fontWeight="700"
                className="select-none transition-colors duration-300"
              >
                {val}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r={34} fill="#ffffff" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx={cx} cy={cy} r={30} fill="#ffffff" stroke="#bae6fd" strokeWidth="1" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-extrabold text-[#0284c7] sm:text-4xl">
          <Counter target={32} visible={visible} />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Patents
        </span>
      </div>
    </div>
  );
}

export default function PatentsAndMissionsSection() {
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const lastClickRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  /* ── Smooth line movement on scroll ── */
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      // Retain manual click selection for 2.5s before continuing scroll tracking
      if (Date.now() - lastClickRef.current < 2500) return;
      if (!ref.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = ref.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          if (rect.top < windowHeight * 0.85 && rect.bottom > windowHeight * 0.15) {
            const totalTravel = rect.height + windowHeight * 0.7;
            const currentScrolled = windowHeight * 0.85 - rect.top;
            const progress = Math.max(0, Math.min(0.999, currentScrolled / totalTravel));
            const targetIndex = Math.min(7, Math.floor(progress * 8));

            setActiveNode(targetIndex);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectNode = (idx) => {
    lastClickRef.current = Date.now();
    setActiveNode(idx);
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section ref={ref} className="bg-white">

      {/* ══════════════════════════════════════
          ROW 1 — 32 Patents
      ══════════════════════════════════════ */}
      <div className="bg-white border-t border-slate-100">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-14 sm:px-10 lg:grid-cols-[1fr_auto_1.1fr] lg:items-center lg:px-16 lg:py-20">
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <h2 className="text-3xl font-extrabold leading-tight text-[#07345c] sm:text-4xl lg:text-[42px]">
              <Counter target={32} visible={visible} /> patents across{" "}
              <Counter target={8} visible={visible} /> field areas
            </h2>
            <p className="mt-3 max-w-[360px] text-sm leading-6 text-slate-500">
              Patents · Published / filed
            </p>

            {activeNode !== null && (
              <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50/80 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                <span className="text-xs font-bold text-[#07345c]">
                  {patentCategories[activeNode].name}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-sky-600 shadow-xs">
                  {patentCategories[activeNode].count} patents
                </span>
              </div>
            )}
          </div>

          <div
            className={`flex items-center justify-center transition-all duration-700 delay-150 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
          >
            <PatentWheel visible={visible} activeIndex={activeNode} onNodeClick={handleSelectNode} />
          </div>

          <ul className={`divide-y divide-slate-100/60 transition-all duration-700 delay-100 ${visible ? "opacity-100" : "opacity-0"}`}>
            {patentCategories.map((cat, i) => (
              <AccordionItem
                key={cat.name}
                cat={cat}
                index={i}
                visible={visible}
                isActive={activeNode === i}
                onSelect={handleSelectNode}
              />
            ))}
          </ul>
        </div>
      </div>

      {/* ══════════════════════════════════════
          ROW 2 — Industry We Serve (Matched to Image Reference)
      ══════════════════════════════════════ */}
      <div className="bg-[#111827] px-6 py-16 sm:px-10 lg:px-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px]">
          
          {/* Header Row with Navigation Arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300 mb-2">
                Versatile aerial systems for diverse real-world applications.
              </p>
              <h2 className="text-3xl font-extrabold sm:text-4xl text-white">
                One platform family, <span className="text-sky-300"> many missions</span>
              </h2>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={scrollLeft}
                aria-label="Previous Slide"
                className="flex h-10 w-10 items-center justify-center bg-sky-300 text-[#07345c] font-bold text-lg transition-colors hover:bg-sky-400 focus:outline-none"
              >
                &lt;
              </button>
              <button
                onClick={scrollRight}
                aria-label="Next Slide"
                className="flex h-10 w-10 items-center justify-center bg-sky-300 text-[#07345c] font-bold text-lg transition-colors hover:bg-sky-400 focus:outline-none"
              >
                &gt;
              </button>
            </div>
          </div>

          {/* Scrollable Industry Cards Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto overflow-y-hidden pb-4 no-scrollbar snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {industries.map((item, i) => (
              <div
                key={item.title}
                className="snap-start shrink-0 w-[280px] sm:w-[320px] lg:w-[calc(25%-18px)] flex flex-col group"
              >
                {/* Image Box with Plus Icon Overlay */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#1f2937]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  
                </div>

                {/* Text Content */}
                <div className="mt-5 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ══════════════════════════════════════
          ROW 3 — ENGINEERED FOR DOMINANCE
      ══════════════════════════════════════ */}
      <div className="relative overflow-hidden bg-[#07204a] px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
        <Image
          src="/Gemini_Generated_Image_pxh7mepxh7mepxh7.png"
          alt="Engineered for Dominance"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_right]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,32,74,0.92)_0%,rgba(7,32,74,0.72)_38%,rgba(7,32,74,0.25)_65%,rgba(7,32,74,0.10)_100%)]" />

        <div className={`relative mx-auto max-w-[1440px] transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl lg:text-4xl drop-shadow-md">
            Engineered<br />
            <span className="text-sky-400">for dominance</span>
          </h2>
          <p className="mt-2.5 max-w-[440px] text-xs sm:text-sm leading-5 text-white/85 drop-shadow-sm">
            Precision-built. Mission-critical. Talk to us about agriculture, defence and enterprise deployments.
          </p>
          <Link
            href="#request-demo"
            className="mt-5 inline-flex h-9 sm:h-10 items-center gap-2.5 bg-sky-400 px-5 text-xs font-bold text-[#07204a] transition-colors hover:bg-sky-300 shadow-md"
          >
            TALK TO US →
          </Link>
        </div>
      </div>
    </section>
  );
}