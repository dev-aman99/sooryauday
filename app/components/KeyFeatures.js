"use client";

import { useState } from "react";

const features = [
  "Tailored and customizable settings for different crops",
  "Easy and Flawless application for Farmers",
  "Equipped with Obstacle avoidance and Terrain Following",
  "Secured and Tamperproof communication between UAV and Ground Control Station",
];

export default function KeyFeatures() {
  const [activeHover, setActiveHover] = useState(null);

  return (
    <div className="mt-6 flex flex-col gap-3.5">
      {features.map((title, index) => {
        const isExpanded = activeHover === index;

        return (
          <div
            key={index}
            onMouseEnter={() => setActiveHover(index)}
            onMouseLeave={() => setActiveHover(null)}
            onClick={() => setActiveHover(isExpanded ? null : index)}
            className={`group relative cursor-pointer overflow-hidden rounded-xl border p-4 transition-all duration-300 ease-out sm:px-5 sm:py-4 ${
              isExpanded
                ? "border-[#1b6fce] bg-white shadow-md ring-1 ring-[#1b6fce]/20 -translate-y-0.5"
                : "border-slate-200/80 bg-slate-50/70 hover:border-[#1b6fce]/60 hover:bg-white hover:shadow-sm"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Blue Checkmark */}
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    isExpanded
                      ? "bg-[#1b6fce] text-white"
                      : "bg-[#1b6fce]/10 text-[#1b6fce] group-hover:bg-[#1b6fce] group-hover:text-white"
                  }`}
                >
                  ✔
                </span>

                {/* Title: Shows half line (truncated) before hover/tap; expands to full line after hover/tap */}
                <h3
                  className={`text-sm font-semibold transition-all duration-300 sm:text-base ${
                    isExpanded
                      ? "text-slate-900 whitespace-normal leading-snug"
                      : "truncate max-w-[220px] sm:max-w-[380px] text-slate-700"
                  }`}
                >
                  {title}
                </h3>
              </div>

              {/* Plus/cross indicator */}
              <div
                className={`ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-base font-light transition-all duration-300 ${
                  isExpanded
                    ? "rotate-45 bg-[#1b6fce] text-white"
                    : "text-slate-400 group-hover:text-[#1b6fce] group-hover:bg-slate-100"
                }`}
              >
                +
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
