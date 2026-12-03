import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AgricultureServicesSection from "../../components/AgricultureServicesSection";
import AgricultureImpactSection from "../../components/AgricultureImpactSection";
import AgricultureBenefitsSection from "../../components/AgricultureBenefitsSection";
import AgricultureWorkflowSection from "../../components/AgricultureWorkflowSection";
import AgricultureFaqSection from "../../components/AgricultureFaqSection";

export const metadata = {
  title: "Agricultural Services | Sooryauday",
  description:
    "AI-powered drone solutions that monitor crop health, detect problems early, reduce farming costs, and improve yields.",
};

export default function AgriculturePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="relative mt-20 flex min-h-[min(760px,calc(100svh-5rem))] items-center overflow-hidden bg-slate-900">
        <Image
          src="/agriculture.webp"
          alt="Farmland at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16">
          <div className="max-w-[740px]">
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              Agricultural Services
            </h1>
            <p className="mt-5 max-w-[620px] text-base font-medium leading-7 text-white/95 drop-shadow sm:text-lg">
              AI-powered drone solutions that monitor crop health, detect
              problems early, reduce farming costs, and improve yields.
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
                BOOK A SPRAY <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <AgricultureServicesSection />
      <AgricultureImpactSection />
      <AgricultureBenefitsSection />
      <AgricultureWorkflowSection />
      <AgricultureFaqSection />
      <Footer />
    </main>
  );
}
