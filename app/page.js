import Link from "next/link";
import Header from "./components/Header";
import ImpactSection from "./components/ImpactSection";
import AboutSection from "./components/AboutSection";
import TechnologySection from "./components/TechnologySection";
import ProductsSection from "./components/ProductsSection";
import SurveillanceSection from "./components/SurveillanceSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import CommandCenterSection from "./components/CommandCenterSection";
import PartnersSection from "./components/PartnersSection";
import HydrogenEnduranceSection from "./components/HydrogenEnduranceSection";
import PatentsAndMissionsSection from "./components/PatentsAndMissionsSection";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import HeroDrone from "./components/HeroDrone";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="group relative h-[360px] overflow-hidden sm:h-[480px]">
        <div className="absolute inset-0 grid lg:grid-cols-[43%_57%]">
            <div className="bg-white" />
              <div className="relative z-10 hidden min-h-[360px] overflow-hidden bg-white lg:flex lg:bg-[#07131e] lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)] items-center justify-center p-4 sm:p-8">
                <HeroDrone />
              </div>
            </div>

            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-6 pt-14 sm:px-10 lg:px-16">
              <div className="max-w-[620px] pb-10 pt-20 lg:pb-0 lg:pt-0">
                <h1 className="text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-[#07345c] sm:text-5xl lg:text-[64px]">
                  Drones that
                  <br />
                  think, spray
                  <br />
                  and <span className="text-sky-300">defend.</span>
                </h1>
                <p className="mt-5 max-w-[580px] text-sm leading-6 text-[#07345c] sm:text-base">
                  Autonomous UAVs for Agriculture and Defence. Certified,<br />
                  field-tested and designed in India.
                </p>
                <div className="mt-6 flex flex-nowrap gap-2 sm:gap-4">
                  <Link
                    href="#products"
                    className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-[#07345c] px-3 text-[10px] font-bold text-white transition-colors hover:bg-[#0a477b] sm:h-12 sm:gap-3 sm:px-6 sm:text-xs"
                  >
                    EXPLORE PLATFORM <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="#contact"
                    className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-sky-100 px-3 text-[10px] font-bold text-[#07345c] transition-colors hover:bg-sky-200 sm:h-12 sm:gap-3 sm:px-6 sm:text-xs"
                  >
                    TALK TO US <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
        </section>

        <ScrollReveal><ImpactSection /></ScrollReveal>
        <ScrollReveal><AboutSection /></ScrollReveal>
        <ScrollReveal><ProductsSection /></ScrollReveal>
        <ScrollReveal><SurveillanceSection /></ScrollReveal>
        <ScrollReveal><TechnologySection /></ScrollReveal>
        <ScrollReveal><CapabilitiesSection /></ScrollReveal>
        <ScrollReveal><CommandCenterSection /></ScrollReveal>
        <ScrollReveal><PartnersSection /></ScrollReveal>
        <ScrollReveal><HydrogenEnduranceSection /></ScrollReveal>
        <ScrollReveal><PatentsAndMissionsSection /></ScrollReveal>
        <ScrollReveal><Footer /></ScrollReveal>
    </main>
  );
}
