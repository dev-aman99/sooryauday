"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const COURSES = [
  {
    id: "small-pilot",
    tabLabel: "Small Remote Pilot",
    title: "Small Remote Pilot Certification Course",
    category: "DGCA PILOT CERTIFICATION",
    duration: "Duration : 40 Hrs (5-7 days)",
    image: "/courses/same pilot.webp",
    href: "/training/small-remote-pilot-certification-course",
    description:
      "Comprehensive DGCA-approved remote pilot certification training for small category drones (up to 25kg). Gain extensive flight simulator hours, ground school theory, dual flight controls, and solo flying skills.",
    badgeTop: "Category: Small (Up to 25kg)",
    badgeBottom: "RPC Licence Issued",
    highlights: ["40 Hours Total Training", "DGCA Approved Syllabus", "Full Flight Sim & Live Field Flying"],
  },
  {
    id: "medium-pilot",
    tabLabel: "Medium Remote Pilot",
    title: "Medium Remote Pilot Certification Course",
    category: "DGCA PILOT CERTIFICATION",
    duration: "Duration : 40 Hrs (5-7 days)",
    image: "/courses/medium remote.webp",
    href: "/training/medium-remote-pilot-certification-course",
    description:
      "Specialized DGCA certification for medium category drones (25kg - 150kg). Master heavy-payload dynamics, complex flight mission planning, battery fleet management, and advanced emergency handling.",
    badgeTop: "Payload Capacity: 25 - 150kg",
    badgeBottom: "Agricultural & Enterprise Ready",
    highlights: ["Heavy Payload Maneuvers", "Fail-Safe & Return-To-Home", "Precision Spraying & Surveying"],
  },
  {
    id: "drone-technician",
    tabLabel: "Drone Technician",
    title: "Drone Technician Course",
    category: "TECHNICAL & MAINTENANCE",
    duration: "Duration : 6 Months",
    image: "/courses/drone-technician.webp",
    href: "/training/drone-technician-course",
    description:
      "In-depth hands-on technical training covering drone assembly, hardware troubleshooting, ESC calibrating, avionics repair, motor maintenance, and routine servicing across industrial UAV platforms.",
    badgeTop: "6 Months Intensive Lab",
    badgeBottom: "Hardware & Avionics Mastery",
    highlights: ["Hardware Assembly & Soldering", "Motor, ESC & Battery Diagnostics", "Telemetry & Firmware Tuning"],
  },
  {
    id: "medium-instructor",
    tabLabel: "Medium Pilot Instructor",
    title: "Medium Remote Pilot Instructor",
    category: "INSTRUCTOR TRAINING PROGRAM",
    duration: "Duration : 72 Hrs (8-9 days)",
    image: "/courses/pilot-instructor.webp",
    href: "/training/medium-remote-pilot-instructor",
    description:
      "Advanced instructor training designed for certified remote pilots aspiring to train the next generation of medium-category drone pilots. Covers pedagogical methods, simulator evaluation, and flight safety supervision.",
    badgeTop: "Duration: 72 Hrs (8-9 days)",
    badgeBottom: "Authorized RPTO Flight Trainer",
    highlights: ["Flight Evaluation Techniques", "Simulator Coaching Protocols", "DGCA RPTO Regulations"],
  },
  {
    id: "small-instructor",
    tabLabel: "Small Pilot Instructor",
    title: "Small Remote Pilot Instructor",
    category: "INSTRUCTOR TRAINING PROGRAM",
    duration: "Duration : 72 Hrs (8-9 days)",
    image: "/courses/small instructor.webp",
    href: "/training/small-remote-pilot-instructor",
    description:
      "Authorized trainer curriculum for small drone instruction. Master regulatory teaching standards, live flight coaching, student risk assessments, and DGCA RPTO compliance protocols.",
    badgeTop: "Duration: 72 Hrs (8-9 days)",
    badgeBottom: "Certified Small Category Trainer",
    highlights: ["Dual-Control Flight Instruction", "Classroom Ground School Delivery", "Safety Audit Compliance"],
  },
];

export default function CoursesShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCourse = COURSES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % COURSES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + COURSES.length) % COURSES.length);
  };

  return (
    <section className="w-full bg-white pt-12 pb-20 sm:pb-28 border-t border-slate-100">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* ── HEADER ROW (Title on left) ── */}
        <div className="pb-6 border-b border-slate-200/80">
          <div>
            <div className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#0284c7]">
              COURSES WE OFFERED
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#071b30]">
              The latest from Sooryauday Drone Academy
            </h2>
          </div>
        </div>

        {/* ── BUTTON TABS (Styled as button tabs per user request) ── */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-1">
            {COURSES.map((course, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={course.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`whitespace-nowrap px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#07345c] text-white shadow-md shadow-[#07345c]/25 ring-2 ring-[#0284c7]/40"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/80"
                  }`}
                >
                  {course.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Navigation arrow controls */}
          <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={handlePrev}
              aria-label="Previous course"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-[#0284c7] hover:text-[#0284c7] hover:bg-sky-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next course"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-[#0284c7] hover:text-[#0284c7] hover:bg-sky-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── FEATURED COURSE PANEL (Matching Image 1: Left text + Button, Right clean image without text) ── */}
        <div className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Details */}
            <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
              {/* Category */}
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284c7]">
                {activeCourse.category}
              </div>

              {/* Title */}
              <h3 className="mt-3.5 text-2xl sm:text-3xl lg:text-[38px] font-black tracking-tight text-[#071b30] leading-[1.15]">
                {activeCourse.title}
              </h3>

              {/* Description (from user images) */}
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {activeCourse.description}
              </p>

              {/* Duration shown in place of Image 2 section data */}
              <div className="mt-5 sm:mt-6 text-sm sm:text-base font-bold text-[#071b30]">
                {activeCourse.duration}
              </div>

              {/* CTA Button */}
              <div className="mt-8 sm:mt-9 flex items-center">
                <Link
                  href={activeCourse.href || "/contact"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#3b82f6] px-8 text-xs sm:text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-[#0284c7] hover:shadow-sky-500/35 hover:-translate-y-0.5"
                >
                  Read More <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Clean image without text overlay */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
                {/* Course Image */}
                <Image
                  src={activeCourse.image}
                  alt={activeCourse.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
