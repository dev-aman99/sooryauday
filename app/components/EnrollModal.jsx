"use client";

import { useState } from "react";

export function EnrollFormCard({
  defaultCourse = "Small Remote Pilot Certification Course",
  onSuccess,
  showClose = false,
  onClose,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: defaultCourse,
    captcha: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSuccess) onSuccess(formData);
  };

  const handleReset = () => {
    setSubmitted(false);
    if (onClose) onClose();
  };

  return (
    <div className="relative w-full max-w-[620px] mx-auto rounded-2xl bg-white p-6 sm:p-9 md:p-10 shadow-2xl text-[#1f2937] border border-slate-100 text-left">
      {/* Optional Close Button (Top-Right) */}
      {showClose && onClose && (
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-6 text-2xl font-light text-slate-400 hover:text-slate-800 transition-colors cursor-pointer leading-none"
        >
          ✕
        </button>
      )}

      {/* Form Heading (Matching User Screenshot) */}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-7 sm:mb-8">
        Enroll Now
      </h2>

      {submitted ? (
        <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-8 text-center text-[#07345c]">
          <div className="text-5xl mb-3 text-[#4683be]">✓</div>
          <div className="text-xl font-bold text-[#111827]">Thank you for Enrolling!</div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
            We have received your enrollment request for <b className="text-[#07345c]">{formData.course}</b>. Our admissions team will reach out to you shortly.
          </p>
          <button
            onClick={handleReset}
            className="mt-6 w-full max-w-xs mx-auto rounded-md bg-[#4683be] hover:bg-[#3b73a8] py-3 text-sm font-semibold text-white shadow-sm cursor-pointer transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* 2-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 sm:gap-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-bold text-[#1f2937] mb-2">
                Name
              </label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter Your Name"
                className="w-full bg-[#f1f1f1] border-0 rounded-md px-4 py-3.5 text-sm text-[#1f2937] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4683be] transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-[#1f2937] mb-2">
                Email
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter Your Email"
                className="w-full bg-[#f1f1f1] border-0 rounded-md px-4 py-3.5 text-sm text-[#1f2937] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4683be] transition-all"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-sm font-bold text-[#1f2937] mb-2">
                Contact Number
              </label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter Your Contact Number"
                className="w-full bg-[#f1f1f1] border-0 rounded-md px-4 py-3.5 text-sm text-[#1f2937] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4683be] transition-all"
              />
            </div>

            {/* Select Course */}
            <div>
              <label className="block text-sm font-bold text-[#1f2937] mb-2">
                Select Course
              </label>
              <div className="relative">
                <select
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full bg-[#f1f1f1] border-0 rounded-md px-4 py-3.5 text-sm text-[#1f2937] focus:outline-none focus:ring-2 focus:ring-[#4683be] cursor-pointer appearance-none pr-9 transition-all"
                >
                  <option>Small Remote Pilot Certification Course</option>
                  <option>Medium Remote Pilot Certification Course</option>
                  <option>Drone Technician Course</option>
                  <option>Medium Remote Pilot Instructor Course</option>
                  <option>Small Remote Pilot Instructor Course</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Captcha Field (Full Width) */}
          <div className="pt-1">
            <input
              required
              type="text"
              value={formData.captcha}
              onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
              placeholder="*Captcha 4 + 8 ="
              className="w-full bg-[#f1f1f1] border-0 rounded-md px-4 py-3.5 text-sm text-[#1f2937] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4683be] transition-all"
            />
          </div>

          {/* Submit Button (Matching User Screenshot #4683be) */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full rounded-md bg-[#4683be] hover:bg-[#3a72a8] text-white py-3.5 text-base font-semibold shadow-sm transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function EnrollModal({ isOpen, onClose, defaultCourse = "Small Remote Pilot Certification Course" }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all animate-fadeIn">
      <EnrollFormCard
        defaultCourse={defaultCourse}
        showClose={true}
        onClose={onClose}
      />
    </div>
  );
}
