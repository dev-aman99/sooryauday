import Image from "next/image";
import Link from "next/link";

const capabilities = [
  {
    index: "01/04",
    tag: "4K THERMAL · AI TRACKING",
    title: "SAV Polaris Tactical",
    description: "AI vehicle and human tracking, 4K thermal",
    image: "/sav-img.png",
    specs: [
      ["ENDURANCE", "40 min"],
      ["SPEED", "20 m/s"],
      ["AGL", "120 m"],
      ["MSL", "4000 m"],
    ],
  },
  {
    index: "02/04",
    tag: "AUTONOMOUS MULTI-PAYLOAD",
    title: "SAV Nova Reaper",
    description: "Autonomous multi-payload release, 4K thermal",
    image: "/nova-reaper.webp",
    specs: [
      ["ENDURANCE", "40 min"],
      ["SPEED", "20 m/s"],
      ["AGL", "120 m"],
      ["MSL", "4000 m"],
    ],
  },
  {
    index: "03/04",
    tag: "HIGH-ALTITUDE CARGO DROP",
    title: "SAV DropStrike",
    description: "Autonomous payload drop, high-altitude ops",
    image: "/dropstrike.webp",
    specs: [
      ["ENDURANCE", "15–20 min"],
      ["SPEED", "25 m/s"],
      ["AGL", "500 m"],
      ["MSL", "4000 m"],
    ],
  },
  {
    index: "04/04",
    tag: "RAPID STRIKE & RELEASE",
    title: "SAV Talon Strike",
    description: "Fast autonomous payload drop platform",
    image: "/talon-strike.webp",
    specs: [
      ["ENDURANCE", "15–20 min"],
      ["SPEED", "25 m/s"],
      ["AGL", "120 m"],
      ["MSL", "2500 m"],
    ],
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="services" className="bg-white px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="text-3xl font-extrabold leading-tight text-[#07345c] sm:text-4xl">
          Accurate. Reliable. Commanded.
        </h2>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Tactical Platforms
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="group relative flex flex-col justify-between border border-slate-200 bg-white p-3.5 sm:p-4 transition-all duration-300 hover:border-sky-300 hover:shadow-md"
            >
              {/* Card Tactical Corner Ticks */}
              <span className="pointer-events-none absolute left-0.5 top-0.5 h-2 w-2 border-l border-t border-slate-400/50" />
              <span className="pointer-events-none absolute right-0.5 top-0.5 h-2 w-2 border-r border-t border-slate-400/50" />
              <span className="pointer-events-none absolute bottom-0.5 left-0.5 h-2 w-2 border-b border-l border-slate-400/50" />
              <span className="pointer-events-none absolute bottom-0.5 right-0.5 h-2 w-2 border-b border-r border-slate-400/50" />

              <div>
                {/* Image Frame with Corner Reticles */}
                <div className="relative mb-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={capability.image}
                      alt={capability.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {/* Tactical Amber Corner Reticles */}
                  <span className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 border-l-2 border-t-2 border-amber-500/80" />
                  <span className="pointer-events-none absolute -right-1 -top-1 h-2 w-2 border-r-2 border-t-2 border-amber-500/80" />
                  <span className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 border-amber-500/80" />
                  <span className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-amber-500/80" />
                </div>

                {/* Tactical Tag & Counter */}
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-teal-600">{capability.tag}</span>
                  <span className="font-mono text-slate-400">{capability.index}</span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-2 text-base font-bold text-[#07345c] sm:text-lg">
                  {capability.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-1">
                  {capability.description}
                </p>

                {/* 2x2 Specs Grid */}
                <div className="mt-4 grid grid-cols-2 divide-x divide-y divide-slate-200 border border-slate-200 bg-slate-50 text-left">
                  {capability.specs.map(([label, value]) => (
                    <div key={label} className="p-2 sm:p-2.5">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                        {label}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#07345c] sm:text-sm">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Action Link */}
              <div className="mt-4 pt-2">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#07345c] transition-colors hover:text-sky-600"
                >
                  REQUEST DEPLOYMENT <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
