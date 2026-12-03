import Link from "next/link";

export const metadata = {
  title: "Quality Policy | Sooryauday Aerial Vehicles",
  description: "Quality Policy and standards of Sooryauday Aerial Vehicles Pvt. Ltd.",
};

export default function PolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumbs */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 mb-1">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <span>Policy</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#061b30]">
              Quality Policy
            </h1>
          </div>

          <a
            href="/quality-policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#07345c] px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-sky-700 transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Quality Policy (PDF)
          </a>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="overflow-hidden rounded-xl bg-white shadow-md border border-slate-200">
          <iframe
            src="/quality-policy.pdf#toolbar=1"
            title="Quality Policy"
            className="h-[750px] w-full border-none"
          />
        </div>
      </div>
    </main>
  );
}
