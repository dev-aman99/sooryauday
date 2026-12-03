"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  {
    label: "PRODUCT",
    children: [
      { label: "Spraycopter", href: "/product/spraycopter" },
      { label: "SooryaDrishti", href: "/product/sooryadrishti" },
      { label: "Spraycopter V2", href: "/product/spraycopter-v2" },
    ],
  },
  {
    label: "SERVICES",
    children: [
      { label: "Agriculture", href: "/services/agriculture" },
      { label: "Public Sector", href: "/services/public-sector" },
    ],
  },
  { label: "TRAINING & EDUCATION", href: "/training" },
  { label: "GALLERY", href: "/gallery" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(null);

  return (
    <div className="relative flex shrink-0 items-center gap-3 lg:gap-5 xl:gap-8">
      {/* Desktop Navigation */}
      <div className="hidden items-center gap-4 lg:flex xl:gap-6">
        {navigation.map((item) => (
          <div key={item.label} className="group/menu relative py-2">
            {item.children ? (
              <span className="flex cursor-pointer items-center gap-1 whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] text-slate-700 hover:text-sky-700 lg:text-xs">
                {item.label}
                <span className="text-[9px] text-slate-400 transition-transform group-hover/menu:rotate-180">
                  ▾
                </span>
              </span>
            ) : (
              <Link
                href={item.href}
                className="whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] text-slate-700 transition-colors hover:text-sky-700 lg:text-xs"
              >
                {item.label}
              </Link>
            )}

            {/* Desktop dropdown — ONLY visible on intentional cursor hover */}
            {item.children && (
              <div className="pointer-events-none invisible absolute left-0 top-full z-30 min-w-48 translate-y-1 rounded border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover/menu:pointer-events-auto group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                {item.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="block whitespace-nowrap px-3 py-2.5 text-xs font-semibold tracking-normal text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <Link
        href="/contact"
        className="hidden h-9 items-center justify-center whitespace-nowrap bg-[#07345c] px-3 text-[10px] font-bold text-white transition-colors hover:bg-[#0a477b] lg:inline-flex"
      >
        GET IN TOUCH
      </Link>

      {/* Mobile hamburger toggle */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-white text-[#07345c] lg:hidden"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="flex w-5 flex-col gap-1">
          <span
            className={`h-0.5 w-full bg-current transition-transform ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-full bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-full bg-current transition-transform ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      {/* Mobile navigation drawer */}
      {open && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-14 z-20 w-60 border border-slate-200 bg-white p-2 shadow-lg lg:hidden"
        >
          {navigation.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileSubmenuOpen === item.label}
                    onClick={() =>
                      setMobileSubmenuOpen((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                    className="flex w-full items-center justify-between px-3 py-3 text-xs font-semibold tracking-[0.08em] text-slate-700 hover:bg-sky-50"
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] text-slate-500 transition-transform ${
                        mobileSubmenuOpen === item.label ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>

                  {/* Submenu collapses/expands cleanly */}
                  {mobileSubmenuOpen === item.label && (
                    <div className="ml-3 border-l-2 border-sky-200 pl-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 text-xs font-medium text-slate-600 hover:bg-sky-50 hover:text-sky-700"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-3 text-xs font-semibold tracking-[0.08em] text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-1 flex h-10 items-center justify-center bg-[#07345c] text-xs font-bold text-white"
          >
            GET IN TOUCH
          </Link>
        </div>
      )}
    </div>
  );
}
