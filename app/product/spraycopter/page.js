import Link from "next/link";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ScrollShowcase from "../../components/ScrollShowcase";
import SprayingShowcase from "../../components/SprayingShowcase";
import LiftSystemSection from "../../components/LiftSystemSection";
import SeamlessSignalSection from "../../components/SeamlessSignalSection";
import ProductCardGallery from "../../components/ProductCardGallery";
import SpraycopterCTA from "../../components/SpraycopterCTA";

export const metadata = {
  title: "Spraycopter | Sooryauday",
};

export default function SpraycopterPage() {
  return (
    <>
      <Header />

      {/* ── Header Banner ── */}
      <main className="relative isolate min-h-svh overflow-hidden bg-[#07131e] text-white">
        <iframe
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          src="https://www.youtube-nocookie.com/embed/RrVO_drrloE?autoplay=1&mute=1&controls=0&loop=1&playlist=RrVO_drrloE&playsinline=1&rel=0&disablekb=1&fs=0&modestbranding=1"
          title="Spraycopter product video"
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-slate-950/40"
        />

        <section className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1440px] flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-16">
          <div className="flex flex-col items-center">
            <h1 className="text-4xl font-medium uppercase leading-tight tracking-[0.04em] text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              Spraycopter
            </h1>

            <nav aria-label="Breadcrumb" className="mt-3">
              <ol className="flex items-center justify-center gap-2 text-xs font-medium text-white/90 drop-shadow sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white hover:underline transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/70">»</li>
                <li>
                  <Link href="/#products" className="hover:text-white hover:underline transition-colors">
                    Product
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/70">»</li>
                <li aria-current="page" className="text-white font-semibold">
                  Spraycopter
                </li>
              </ol>
            </nav>

            <a
              href="https://youtu.be/RrVO_drrloE"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-500/80 px-6 text-sm font-semibold text-white shadow-md backdrop-blur transition-colors hover:bg-slate-600/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Watch Video <span aria-hidden="true">▶</span>
            </a>
          </div>
        </section>
      </main>

      {/* ── Ensures Section ── */}
      <section className="bg-white pt-14 pb-8 sm:pt-16 sm:pb-10">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16 space-y-16 sm:space-y-20">

          {/* Row 1 — Ensures convenient transport: text left, video right */}
          <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:gap-16">
            {/* Text */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl leading-tight">
                Ensures convenient transport
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                The lightweight construction features a one-arm-ping handle,
                making safe transport easier and improving convenience for
                vehicle loading and field operations.
              </p>
            </div>
            {/* Video */}
            <div className="w-full lg:w-[520px] xl:w-[560px] shrink-0">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg bg-slate-100">
                <video
                  className="h-full w-full object-cover"
                  src="/ensures/1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          </div>

          {/* Row 2 — Automatic Operation: video left, text right */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            {/* Video */}
            <div className="w-full lg:w-[520px] xl:w-[560px] shrink-0">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg bg-slate-100">
                <video
                  className="h-full w-full object-cover"
                  src="/ensures/2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
            {/* Text */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl leading-tight">
                Automatic Operation
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Fly one mission for field boundary and obstacle scanning to
                generate the spraying scenario in real time. Then with one
                click, the drone takes off for automatic operation. It stops
                and automatically refills or recharges on battery.
              </p>
            </div>
          </div>

          {/* Row 3 — Terrain Following Without Aerial Mapping: text left, video right */}
          <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:gap-16">
            {/* Text */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl leading-tight">
                Terrain Following Without Aerial Mapping
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                More accurate altitude stabilisation and more reliable Terrain
                Following. The Agras T50 can precisely detect obstacles and
                perform Terrain Following operations for carry out Terrain
                Following operations without aerial mapping, making operation
                simpler and more efficient.
              </p>
            </div>
            {/* Video */}
            <div className="w-full lg:w-[520px] xl:w-[560px] shrink-0">
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg bg-slate-100">
                <video
                  className="h-full w-full object-cover"
                  src="/ensures/3.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Scroll Showcase: Beginner Friendly ── */}
      <ScrollShowcase
        imageSrc="/spraying.jpg"
        imageAlt="Spraycopter – beginner-friendly drone operation in the field"
      />

      {/* ── Field / Orchard Spraying Modes ── */}
      <SprayingShowcase />

      {/* ── Lift System Section ── */}
      <LiftSystemSection />

      {/* ── Seamless Signal Stability Section ── */}
      <SeamlessSignalSection />

      {/* ── Product Card Gallery Grid ── */}
      <ProductCardGallery />

      {/* ── Compact CTA Section ── */}
      <SpraycopterCTA />

      <Footer />
    </>
  );
}
