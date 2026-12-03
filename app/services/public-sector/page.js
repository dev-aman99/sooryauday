import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PublicSectorServicesSection from "../../components/PublicSectorServicesSection";
import PublicSectorBenefitsSection from "../../components/PublicSectorBenefitsSection.jsx";
import PublicSectorWorkflowSection from "../../components/PublicSectorWorkflowSection";
import PublicSectorFaqSection from "../../components/PublicSectorFaqSection";

export const metadata = {
  title: "Public Sector | Sooryauday",
  description:
    "Drones are revolutionizing agriculture and public sector initiatives by enhancing efficiency, precision, and sustainability.",
};

export default function PublicSectorPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* ── Hero Banner (Matching Agriculture page layout with /public.webp) ── */}
      <section className="relative mt-20 flex min-h-[min(760px,calc(100svh-5rem))] items-center overflow-hidden bg-slate-900">
        <Image
          src="/public.webp"
          alt="Public sector aerial drone operations"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Cinematic dark gradients for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16">
          <div className="max-w-[760px]">
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              Public Sector
            </h1>

            <p className="mt-5 max-w-[640px] text-base font-medium leading-7 text-white/95 drop-shadow sm:text-lg">
              Drones are revolutionizing agriculture and public sector initiatives
              by enhancing efficiency, precision, and sustainability.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#07345c] px-6 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#0a477b]"
              >
                PARTNER WITH US <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 bg-sky-100 px-6 text-xs sm:text-sm font-bold text-[#07345c] transition-colors hover:bg-sky-200"
              >
                TALK TO US <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Drone Inspections & Public Sector Services Bento Grid ── */}
      <PublicSectorServicesSection />

      {/* ── Public Sector Sections (Benefits, Workflow, FAQ) ── */}
      <PublicSectorBenefitsSection />
      <PublicSectorWorkflowSection />
      <PublicSectorFaqSection />

      <Footer />
    </main>
  );
}
