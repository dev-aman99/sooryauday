"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import EnrollModal from "../../components/EnrollModal";

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#0284c7]"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function SmallRemotePilotCoursePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-sky-50/40 to-white text-[#061b30] font-sans flex flex-col justify-between">
      {/* ── Fixed Existing Header ── */}
      <Header />

      {/* ── Top Hero Banner (Matching Image Exactly, Wide Layout) ── */}
      <section className="relative w-full pt-20 overflow-hidden bg-[#07345c]">
        <div className="relative h-[260px] sm:h-[340px] md:h-[400px] lg:h-[440px] w-full">
          <Image
            src="/course-detail/course_detail.png"
            alt="Embrace the Future. Be a Certified Drone Pilot"
            fill
            priority
            className="object-cover object-[center_30%]"
          />
          {/* Subtle gradient overlay to ensure text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061b30]/70 via-[#07345c]/25 to-transparent" />

          {/* Banner Text Overlay */}
          <div className="relative mx-auto flex h-full max-w-[1344px] items-center px-6 sm:px-10 lg:px-16">
            <h1 className="w-fit text-2xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent tracking-tight leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
              Embrace the Future.
              <br />
              Be a Certified Drone Pilot
            </h1>
          </div>
        </div>
      </section>

      {/* ── Main Content Container (Wide Layout matching site max-w-[1344px]) ── */}
      <main className="mx-auto w-full max-w-[1344px] px-6 sm:px-10 lg:px-16 py-12 sm:py-16 space-y-10 sm:space-y-14">
        {/* ── Course Overview Section ── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold bg-gradient-to-r from-[#07345c] via-[#0284c7] to-[#0ea5e9] bg-clip-text text-transparent tracking-tight leading-tight">
              Small Remote Pilot
              <br />
              Certification Course
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              The Small Remote Pilot Certification Course by SAV is a 40-hour program
              that covers drone technology, safety protocols, and industry applications.
              It offers both theoretical and practical training, including hands-on
              instruction with expert pilots. Participants receive a DGCA-approved UAV
              license valid for 10 years upon completion. The course prepares
              individuals for careers in the growing drone industry with access to
              authorized flying zones.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#07345c] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md shadow-[#07345c]/15 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#0284c7] hover:shadow-lg hover:shadow-sky-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 motion-reduce:transition-none cursor-pointer"
              >
                Enroll In Course <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Drone Image (Full size, no bg color, no border) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex w-full items-center justify-center aspect-[16/10] sm:aspect-[4/3]">
              <Image
                src="/course-detail/Untitled-1.png"
                alt="Small Remote Pilot Drone"
                width={520}
                height={340}
                className="w-full max-w-[500px] h-auto object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Stats Bar (Earning, Rating, Duration) ── Matching Image 1 */}
        <section className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#edf5fd] to-sky-50 p-6 sm:p-8 border border-[#dce8f5] shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-lg motion-reduce:transition-none">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#d4e4f5] text-center">
            {/* Earning */}
            <div className="flex flex-col items-center justify-center px-4">
              <div className="h-11 w-11 relative flex items-center justify-center">
                <Image
                  src="/course-detail/salary.png"
                  alt="Earning"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </div>
              <span className="mt-3 text-lg sm:text-xl font-bold text-[#061b30] transition-colors duration-300 group-hover:text-[#0284c7]">Earning</span>
              <span className="text-xs sm:text-sm text-slate-600 mt-1">
                License valid for 10 years
              </span>
            </div>

            {/* Rating */}
            <div className="flex flex-col items-center justify-center px-4 pt-4 sm:pt-0">
              <div className="h-11 w-11 relative flex items-center justify-center">
                <Image
                  src="/course-detail/rate.png"
                  alt="Rating"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </div>
              <span className="mt-3 text-lg sm:text-xl font-bold text-[#061b30] transition-colors duration-300 group-hover:text-[#0284c7]">Rating</span>
              <span className="text-xs sm:text-sm text-slate-600 mt-1">536 Reviews</span>
            </div>

            {/* Duration */}
            <div className="flex flex-col items-center justify-center px-4 pt-4 sm:pt-0">
              <div className="h-11 w-11 relative flex items-center justify-center">
                <Image
                  src="/course-detail/back-in-time.png"
                  alt="Duration"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </div>
              <span className="mt-3 text-lg sm:text-xl font-bold text-[#061b30] transition-colors duration-300 group-hover:text-[#0284c7]">Duration</span>
              <span className="text-xs sm:text-sm text-slate-600 mt-1">
                40 Hrs (5-7 days)
              </span>
            </div>
          </div>
        </section>

                  {/* ── Two Cards: Course Details & Skills You Will Gain ── */}
                  <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Card 1: Course Details */}
                    <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl motion-reduce:transition-none">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#061b30] mb-6 transition-colors duration-300 group-hover:text-[#0284c7]">
                        Course Details
                      </h3>
                      <ul className="space-y-4 text-sm sm:text-base">
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Duration:</strong>{" "}
                            40 Hours (5-7 Days)
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Certification:</strong>{" "}
                            DGCA Approved (Valid for 10 Years)
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Minimum Education:</strong>{" "}
                            10th Pass or equivalent
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Minimum Age:</strong>{" "}
                            18 Years
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Card 2: Skills You Will Gain */}
                    <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl motion-reduce:transition-none">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#061b30] mb-6 transition-colors duration-300 group-hover:text-[#0284c7]">
                        Skills You Will Gain
                      </h3>
                      <ul className="space-y-4 text-sm sm:text-base">
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Master Drone Operations:</strong>{" "}
                            From basic to advanced control.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Compliance with Regulations:</strong>{" "}
                            Deep understanding of DGCA regulations and protocols.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">UAV Safety:</strong>{" "}
                            Key focus on safety, emergency procedures, and risk mitigation.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Industry Application Expertise:</strong>{" "}
                            Agriculture, corporate use, and beyond.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* ── Course Structure Section ── */}
                  <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#eaf3fc] to-sky-50 p-7 sm:p-10 border border-[#e0ecf8]">
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#061b30] mb-7">
                      Course Structure
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {[
                        { num: 1, title: "Module 1: Introduction to UAVs" },
                        { num: 2, title: "Module 2: Aircraft Basics and Safety Protocols" },
                        { num: 3, title: "Module 3: Drone Control and Navigation" },
                        { num: 4, title: "Module 4: Payload Operations and Industry Applications" },
                        { num: 5, title: "Module 5: Advanced Flight Techniques and Emergency Procedures" },
                        { num: 6, title: "Module 6: DGCA Licensing Exam Preparation" },
                      ].map((module) => (
                        <div
                          key={module.num}
                          className="group flex items-center gap-4 rounded-xl bg-white p-4 sm:p-5 shadow-sm border border-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md motion-reduce:transition-none"
                        >
                          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[#d9e9f8] text-sm sm:text-base font-bold text-[#0d5cb6] transition-colors duration-300 group-hover:bg-[#0284c7] group-hover:text-white">
                            {module.num}
                          </span>
                          <span className="text-sm sm:text-base font-bold text-[#061b30] transition-colors duration-300 group-hover:text-[#0284c7]">
                            {module.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ── Why Enroll In This Course? Section ── */}
                  <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center pt-2 pb-6">
                    {/* Left Column: Benefits List */}
                    <div className="lg:col-span-7">
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#061b30] mb-6">
                        Why Enroll In This Course?
                      </h3>
                      <ul className="space-y-4 text-sm sm:text-base">
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            <strong className="font-bold text-[#061b30]">Expert Instructors:</strong>{" "}
                            Learn from professionals with over 500 hours of flight experience.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            Offers UAV-related services including Drone as a Service (DaaS),
                            skill training, and drone manufacturing.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-slate-600 leading-relaxed">
                            Multiple training centers across India, ensuring accessibility for
                            aspiring drone pilots.
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Right Column: 3D Stack of Books Image */}
                    <div className="lg:col-span-5 flex items-center justify-center">
                      <div className="relative w-72 sm:w-80 lg:w-96 h-auto">
                        <Image
                          src="/course-detail/books.webp"
                          alt="Course curriculum and study material"
                          width={380}
                          height={300}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </section>
                </main>

                {/* ── Fixed Existing Footer ── */}
                <Footer />

                {/* ── Enroll Modal ── */}
                <EnrollModal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  defaultCourse="Small Remote Pilot Certification Course"
                />
              </div>
              );
}
