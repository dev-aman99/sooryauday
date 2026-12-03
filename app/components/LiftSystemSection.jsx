export default function LiftSystemSection() {
  return (
    <section className="bg-white py-10 sm:py-14 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-sky-500 uppercase">
            The Future of Farming with SPRAYCOPTOR
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Smarter Spraying, Better Farming.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            SPRAYCOPTOR redefines farming with advanced drone technology, delivering precision-targeted spraying for increased crop yields and reduced resource consumption. Experience greater efficiency, cost savings, and time optimization with one powerful agricultural solution.
          </p>
        </div>

        {/* Video Display Card */}
        <div className="relative aspect-[16/9] min-h-[340px] sm:min-h-[460px] md:min-h-[540px] w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl bg-slate-950">
          <video
            className="h-full w-full object-cover"
            src="/video-1.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/video-1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Three Action Buttons (Styled per Image 2 theme) */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <a
            href="/specifications.webp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[190px] sm:min-w-[210px] items-center justify-center rounded-md bg-gradient-to-r from-[#203a56] to-[#2563eb] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-white uppercase shadow-md transition-all duration-300 hover:from-[#172d46] hover:to-[#1d4ed8] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            SPECIFICATIONS
          </a>
          <a
            href="/maintenance-manual.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[190px] sm:min-w-[210px] items-center justify-center rounded-md bg-gradient-to-r from-[#203a56] to-[#2563eb] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-white uppercase shadow-md transition-all duration-300 hover:from-[#172d46] hover:to-[#1d4ed8] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            MAINTENANCE MANUAL
          </a>
          <a
            href="/flight-manual.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[190px] sm:min-w-[210px] items-center justify-center rounded-md bg-gradient-to-r from-[#203a56] to-[#2563eb] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-white uppercase shadow-md transition-all duration-300 hover:from-[#172d46] hover:to-[#1d4ed8] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            FLIGHT MANUAL
          </a>
        </div>

      </div>
    </section>
  );
}
