import Link from "next/link";
import Image from "next/image";

export default function SpraycopterCTA() {
  return (
    <section className="relative overflow-hidden w-full bg-[#071F3D]">
      {/* Background Image: spraying.jpg */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/spraying.jpg"
          alt="SprayCopter spraying field operations background"
          fill
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        {/* Deep blue site theme atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#03152B]/90 via-[#07244A]/75 to-[#0A3266]/80" />
      </div>

      {/* Content Container - Compact slim height */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16 py-6 sm:py-7 lg:py-8 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        
        {/* Left Text Block */}
        <div className="max-w-2xl">
          <h2 className="text-white text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight leading-snug">
            Talk to us about SprayCopter
          </h2>
          <p className="mt-1.5 text-blue-100/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
            Learn how SprayCopter can support your spraying and lifting needs in real field operations.
          </p>
        </div>

        {/* Right CTA Button - Site Theme Blue */}
        <div className="shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[#1A91E8] hover:bg-[#1479C4] text-white font-bold text-xs sm:text-sm px-6 sm:px-7 py-3 rounded-md tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 shadow-md hover:shadow-lg"
          >
            GET IN TOUCH
            <span aria-hidden="true" className="text-sm font-bold">&rarr;</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
