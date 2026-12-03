"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FAQ_ITEMS = [
  {
    question: "How can drones improve farming efficiency?",
    answer:
      "Drones provide real-time aerial insights, helping farmers monitor crop health, optimize irrigation, detect diseases, and improve spraying accuracy. This leads to higher yields, reduced costs, and better resource management.",
  },
  {
    question: "What types of drones do you use for agriculture?",
    answer:
      "We use specialized agricultural drones equipped with high-resolution cameras, multispectral sensors, and GPS-guided sprayers for precision farming.",
  },
  {
    question: "What crops benefit the most from drone services?",
    answer:
      "Drones can be used for a wide range of crops, including wheat, rice, corn, soybeans, vineyards, orchards, and other high-value crops that require regular monitoring and precision treatment.",
  },
  {
    question: "Is drone spraying safe for organic farming?",
    answer:
      "Yes! Drone spraying ensures targeted application, minimizing chemical use and preventing over-spraying, making it a viable option for organic farming when using approved bio-friendly pesticides and fertilizers.",
  },
  {
    question: "How does NDVI analysis help in farming?",
    answer:
      "NDVI (Normalized Difference Vegetation Index) helps identify plant health by detecting stress levels, nutrient deficiencies, and disease outbreaks early, allowing farmers to take timely action.",
  },
  {
    question: "How much does drone spraying cost per acre?",
    answer:
      "Costs depend on crop type, acreage, and specific requirements such as high-volume spraying or multispectral health mapping. Our precision spraying significantly reduces chemical and water usage, resulting in net cost savings compared to manual spraying.",
  },
  {
    question: "What is the smallest field you will spray?",
    answer:
      "We serve farms of all scales—from individual family holdings to large agri-commercial estates. For small plots, we often coordinate neighborhood cluster schedules to ensure accessible, cost-effective service.",
  },
  {
    question: "How soon can you come to my field?",
    answer:
      "Our certified drone pilot teams are deployed across active regions. Subject to weather conditions and local scheduling, operations typically begin within 24 to 48 hours of booking.",
  },
];

export default function AgricultureFaqSection() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default
  const containerRef = useRef(null);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      gsap.fromTo(
        ".faq-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".faq-section",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Accordion items entrance
      gsap.fromTo(
        ".faq-item",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".faq-accordion",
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
      aria-labelledby="faq-heading"
      className="faq-section relative w-full bg-[#f8fafc] border-t border-slate-200/70"
      style={{
        paddingTop: "2rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[38%_62%] gap-10 lg:gap-16 items-start">

          {/* ── Left Column: Sticky Title & WhatsApp Support Callout ── */}
          <div className="faq-header lg:sticky lg:top-28">
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#0284c7] mb-2.5">
              — FAQ
            </div>

            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] text-[#07345c] leading-[1.12]"
            >
              Answers before you{" "}
              <span className="block text-[#0284c7]">ask.</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
              Still unsure about something? Message us on WhatsApp — a real person
              from the operations team replies.
            </p>

            <div className="mt-7">
              <a
                href="https://wa.me/919045507550?text=Hello%20Sooryauday%2C%20I%20have%20a%20question%20about%20agricultural%20drone%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#07345c] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_8px_24px_rgba(7,52,92,0.22)] transition-all duration-200 hover:bg-[#0284c7] hover:shadow-[0_12px_28px_rgba(2,132,199,0.32)] hover:-translate-y-0.5 active:translate-y-0"
              >
                {/* WhatsApp SVG Icon */}
                <svg
                  className="w-4 h-4 fill-current shrink-0"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Chat on WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* ── Right Column: Interactive Accordion List ── */}
          <div className="faq-accordion lg:pr-8 xl:pr-12 divide-y divide-slate-200/90 border-t border-b border-slate-200/90">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const itemId = `faq-item-${index}`;
              const answerId = `faq-answer-${index}`;

              return (
                <div key={item.question} className="faq-item py-1">
                  <button
                    type="button"
                    id={itemId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left group transition-colors focus:outline-none"
                  >
                    <span
                      className={`text-[15px] sm:text-base font-bold transition-colors leading-snug tracking-tight ${isOpen
                        ? "text-[#0284c7]"
                        : "text-[#07345c] group-hover:text-[#0284c7]"
                        }`}
                    >
                      {item.question}
                    </span>

                    {/* Chevron Indicator */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen
                        ? "bg-[#07345c] border-[#07345c] text-white rotate-180"
                        : "bg-white border-slate-200 text-slate-500 group-hover:border-[#0284c7] group-hover:text-[#0284c7]"
                        }`}
                    >
                      <svg
                        className="w-3.5 h-3.5 transition-transform"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={itemId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out overflow-hidden ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="min-h-0">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pb-5 pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
