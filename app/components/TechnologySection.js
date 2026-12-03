import Image from "next/image";

const capabilities = [
  {
    title: "Sense",
    description: "Airborne RF intelligence, stereo vision, IMU and terrain radar build a live picture of the mission environment.",
    icon: "◎",
  },
  {
    title: "Decide",
    description: "Edge AI runs onboard in real time. Navigation stays resilient in GNSS-denied and contested conditions.",
    icon: "▣",
  },
  {
    title: "Act",
    description: "Autonomous missions from one-tap crop spraying to BVLOS surveillance, with encrypted links and fail-safes.",
    icon: "⊙",
  },
];

const technologies = [
  "GNSS",
  "Computer Vision",
  "LiDAR",
  "Radar",
  "AI Processor",
  "Flight Control",
  "Secure Comms",
];

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="overflow-x-hidden bg-[#062d50] text-white sm:min-h-[500px]"
    >
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[44%_56%]">

        {/* Left Content */}
        <div className="flex flex-col justify-center px-6 py-6 sm:px-10 sm:py-12 lg:px-12 lg:py-16">

          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-400">
            Technology
          </p>

          <h2 className="mt-3 max-w-[480px] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            Intelligence in every airframe.
          </h2>

          <p className="mt-5 max-w-[500px] text-base leading-7 text-white/75 sm:text-lg">
            Our IP lives in algorithms, sensor fusion and AI models. Processing happens onboard, so our drones keep working where conventional systems lose capability.
          </p>

          {/* Capabilities */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {capabilities.map((item) => (
              <div key={item.title} className="min-w-0">

                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-blue-400 text-2xl text-blue-400">
                  {item.icon}
                </div>

                <h3 className="text-base font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  {item.description}
                </p>

              </div>
            ))}
          </div>
        </div>

        {/* Right Technical Image */}
        <div className="relative flex min-h-0 flex-col items-center justify-center gap-5 overflow-hidden px-4 py-4 sm:min-h-[500px] sm:flex-row sm:justify-between sm:gap-0 sm:px-6 sm:py-0">

          {/* Centered Drone Image - scaled small to show full drone */}
          <div className="relative flex h-40 w-full flex-1 items-center justify-center px-2 sm:h-[320px] sm:px-4 lg:h-[360px]">
            <div className="relative h-full w-full max-w-[460px]">
              <Image
                src="/technology.png"
                alt="Autonomous UAV technology and aircraft systems"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 70vw"
                className="object-contain object-center mix-blend-lighten scale-90 sm:scale-95"
              />
            </div>
          </div>

          {/* Technology List */}
          <div className="z-10 grid w-full shrink-0 grid-cols-2 gap-3 sm:w-[175px] sm:grid-cols-1 sm:gap-5">
            {technologies.map((technology) => (
              <div
                key={technology}
                className="flex items-center gap-3 text-xs font-medium text-white/90 sm:text-sm"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-400 text-[10px] text-blue-400">
                  ✥
                </span>
                <span>{technology}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
