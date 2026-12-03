const highlights = [
  {
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11">
        <path d="M37 9C20 9 10 18 10 35c14 0 25-8 27-26Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M10 39c7-10 14-16 24-22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Higher Yields",
    description: "Smarter Agriculture",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11">
        <path d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11l15-6Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="m17 24 5 5 10-11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Stronger Security",
    description: "Critical Infrastructure",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11">
        <circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="3" fill="currentColor" />
        <path d="M24 5v7m0 24v7M5 24h7m24 0h7M10.6 10.6l5 5m16.8 16.8 5 5m0-26.8-5 5m-16.8 16.8-5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Autonomous Operations",
    description: "AI-Powered Intelligence",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11">
        <circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M24 5v5m0 28v5M5 24h5m28 0h5M10.6 10.6l3.5 3.5m19.8 19.8 3.5 3.5m0-26.8-3.5 3.5m-19.8 19.8-3.5 3.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Made in India",
    description: "Global-Grade Engineering",
  },
];

const metrics = [
  { value: "2023", label: "Established", subLabel: "Incorporated" },
  { value: "57+", suffix: "yrs", label: "Heritage", subLabel: "Group legacy" },
  { value: "30+", label: "Innovation", subLabel: "Patents published" },
  { value: "10", label: "Platforms", subLabel: "Products" },
  { value: "DGCA", label: "Certification", subLabel: "Type-certified" },
];

export default function ImpactSection() {
  return (
    <section aria-label="Our impact">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-6 py-7 sm:gap-8 sm:px-10 md:gap-6 lg:grid-cols-4 lg:px-16 lg:py-8">
        {highlights.map((highlight) => (
          <div key={highlight.title} className="flex items-center gap-4 lg:justify-center">
            <div className="shrink-0 text-[#2563eb]">{highlight.icon}</div>
            <div>
              <h2 className="text-sm font-bold text-[#07345c] sm:text-base">
                {highlight.title}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {highlight.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#07345c] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-5 lg:px-16">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex min-h-[145px] flex-col justify-center border-b border-white/25 px-3 py-5 last:border-b-0 even:border-l sm:border-b-0 sm:border-l sm:px-4 sm:py-6 sm:first:border-0 lg:items-center"
            >
              <div className="w-fit">
                <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-sky-200">
                  {metric.label}
                </p>
                <div className="mt-3 flex items-end gap-2">
                  <strong className="text-4xl font-bold leading-none tracking-[-0.05em] sm:text-5xl">
                    {metric.value}
                  </strong>
                  {metric.suffix && (
                    <span className="mb-0.5 text-sm text-sky-100">{metric.suffix}</span>
                  )}
                </div>
                <p className="mt-2 text-xs text-sky-100 sm:text-sm">{metric.subLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
