
import Image from "next/image";

const features = [
  {
    number: "1",
    title: "Autonomous Agronomy Engine",
    description:
      "Automatically configures drone spraying by crop type and growth stage.",
    position: "left",
  },
  {
    number: "2",
    title: "Smart Crop Intelligence",
    description:
      "Cloud-synced settings for wheat, rice, cotton, and sugarcane.",
    position: "left",
  },
  {
    number: "3",
    title: "Real-Time Monitoring",
    description:
      "Radar and smart sensors monitor terrain, wind, liquid flow, and tank levels.",
    position: "right",
  },
  {
    number: "4",
    title: "Fully Autonomous Operation",
    description:
      "Zero manual setup with automatic altitude hold for stable flight.",
    position: "right",
  },
];

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="overflow-hidden bg-[#293858] px-5 py-12 sm:px-8 lg:px-12"
    >

      {/* SECTION HEADING */}
      <div className="mx-auto mb-10 max-w-[1050px] text-center sm:mb-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.4em] text-sky-300">
          SprayCopter
        </p>

        <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl sm:leading-[1.06] md:text-5xl lg:text-[50px] lg:leading-[1.05]">
          <span className="text-sky-300">Next-Gen</span> The autonomous agronomy engine.
          <br className="hidden sm:inline" />{" "}
          <span className="text-sky-300">DGCA type-certified.</span>
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_2.5fr_1fr] lg:gap-5">

        {/* LEFT FEATURES */}
        <div className="order-2 flex flex-col justify-center gap-9 lg:order-1 lg:gap-12">
          {features
            .filter((feature) => feature.position === "left")
            .map((feature) => (
              <div
                key={feature.number}
                className="flex items-start gap-5 text-right"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm font-medium leading-7 text-slate-200 sm:text-base">
                    {feature.description}
                  </p>
                </div>

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-300 text-2xl font-extrabold text-[#07345c]">
                  {feature.number}
                </div>
              </div>
            ))}
        </div>

        {/* CENTER DRONE IMAGE */}

        {/* CENTER DRONE IMAGE */}
        <div className="relative order-1 flex min-h-[280px] items-center justify-center lg:order-2 lg:min-h-[460px]">

          <div className="relative h-[300px] w-full sm:h-[400px] lg:h-[460px]">

            <Image
              src="/Gemini_Generated_Image_1mm0tv1mm0tv1mm0-removebg-preview.png"
              alt="Advanced SprayCopter agricultural drone"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain object-center transition-transform duration-500 hover:scale-105"
            />

            {/* FEATURE 1 */}
            <div className="group absolute left-[17%] top-[30%] z-20">
              <button
                type="button"
                aria-label="4K Stabilized Camera details"
                className="h-3 w-3 hotspot-wave rounded-full bg-sky-300 shadow-lg transition-transform duration-300 hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 translate-y-2 rounded-lg bg-white p-4 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <h4 className="text-sm font-extrabold text-[#07345c]">
                  4K Stabilized Camera
                </h4>
                <p className="mt-2 text-xs leading-5 text-[#07345c]">
                  Capture sharp photos and smooth video with 3-axis stabilization.
                </p>
              </div>
            </div>

            {/* FEATURE 2 */}
            <div className="group absolute left-[50%] top-[20%] z-20">
              <button
                type="button"
                aria-label="Brushless Motors details"
                className="h-3 w-3 hotspot-wave rounded-full bg-sky-300 shadow-lg transition-transform duration-300 hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 translate-y-2 rounded-lg bg-white p-4 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <h4 className="text-sm font-extrabold text-[#07345c]">
                  Brushless Motors
                </h4>
                <p className="mt-2 text-xs leading-5 text-[#07345c]">
                  Quiet, powerful motors for strong lift and enhanced durability.
                </p>
              </div>
            </div>

            {/* FEATURE 3 */}
            <div className="group absolute right-[17%] top-[39%] z-20">
              <button
                type="button"
                aria-label="Carbon Fiber Frame details"
                className="h-3 w-3 hotspot-wave rounded-full bg-sky-300 shadow-lg transition-transform duration-300 hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 translate-y-2 rounded-lg bg-white p-4 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <h4 className="text-sm font-extrabold text-[#07345c]">
                  Carbon Fiber Frame
                </h4>
                <p className="mt-2 text-xs leading-5 text-[#07345c]">
                  Lightweight and strong carbon fiber arms for stability and durability.
                </p>
              </div>
            </div>

            {/* FEATURE 4 */}
            <div className="group absolute left-[40%] bottom-[18%] z-20">
              <button
                type="button"
                aria-label="GPS Assisted Navigation details"
                className="h-3 w-3 hotspot-wave rounded-full bg-sky-300 shadow-lg transition-transform duration-300 hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 translate-y-2 rounded-lg bg-white p-4 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <h4 className="text-sm font-extrabold text-[#07345c]">
                  GPS Assisted Navigation
                </h4>
                <p className="mt-2 text-xs leading-5 text-[#07345c]">
                  Stable hovering and auto return-to-home with precise GPS positioning.
                </p>
              </div>
            </div>

          </div>
        </div>


        {/* RIGHT FEATURES */}
        <div className="order-3 flex flex-col justify-center gap-9 lg:gap-12">
          {features
            .filter((feature) => feature.position === "right")
            .map((feature) => (
              <div
                key={feature.number}
                className="flex items-start gap-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-300 text-2xl font-extrabold text-[#07345c]">
                  {feature.number}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm font-medium leading-7 text-slate-200 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
        </div>

      </div>
    </section>
  );
}
