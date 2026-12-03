import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CoursesShowcaseSection from "../components/CoursesShowcaseSection";

export const metadata = {
  title: "Control the Sky | Certified Drone Pilot Training | Sooryauday",
  description:
    "Control the sky. Build your career as a certified drone pilot with Sooryauday DGCA certified drone pilot licence programs.",
};

export default function TrainingPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col justify-between">
      <Header />

      {/* ── HERO BANNER (Sleek compact height with diagonal accent divider and right-shifted drone) ── */}
      <section className="relative mt-20 w-full overflow-hidden bg-[#05111d] min-h-[380px] lg:min-h-[430px] flex items-center">
        {/* Drone Background Image - Shifted significantly towards the right side */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[70%] xl:w-[66%] z-0 overflow-hidden">
          <Image
            src="/training-header.webp"
            alt="DGCA Drone Pilot Training in India - Sooryauday Aerial Vehicles"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-center translate-x-8 sm:translate-x-16 lg:translate-x-24 scale-105"
          />
        </div>

        {/* Mobile Dark Overlay (Ensures full text contrast on small screens) */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#05111d] via-[#05111d]/90 to-transparent lg:hidden" />

        {/* Desktop Slanted Diagonal Accent Layer (Electric Blue Stripe) */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[48%] z-[2] bg-[#0284c7]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)",
          }}
        />

        {/* Desktop Slanted Dark Navy Content Card */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[48%] z-[3] bg-[#05111d]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 6px) 0, calc(82% - 6px) 100%, 0 100%)",
          }}
        />

        {/* Content Container (Sleek compact vertical padding) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-7 sm:py-8 lg:py-10">
          <div className="max-w-[480px] xl:max-w-[520px]">
            {/* Tagline / Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-white">
              <span>LEARN. FLY. LEAD THE FUTURE.</span>
              <span className="inline-block h-[2px] w-7 bg-[#0284c7] rounded-full" />
            </div>

            {/* Main Headline */}
            <h1 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black tracking-tight text-white uppercase leading-[1.1]">
              <span>CONTROL THE SKY.</span>
              <br />
              <span className="text-[#0284c7]">
                BUILD YOUR CAREER AS A CERTIFIED DRONE PILOT
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="mt-3 sm:mt-3.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-200/90 font-normal max-w-lg">
              Sooryauday is a DGCA certified drone training institute in India, with its own authorized Remote Pilot Training Organization (RPTO). Our DGCA drone pilot licence programs build flying skills, confidence and career opportunities in India&apos;s growing drone industry.
            </p>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-full bg-[#0284c7] px-6 sm:px-7 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-white shadow-md shadow-[#0284c7]/35 transition-all hover:bg-[#0369a1] hover:-translate-y-0.5"
              >
                ENQUIRE NOW <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-full border border-white bg-transparent px-6 sm:px-7 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-white transition-all hover:bg-white hover:text-[#071b30] hover:-translate-y-0.5"
              >
                GET IN TOUCH <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US SECTION (Image 1 layout with Image 2 information) ── */}
      <section className="w-full bg-white pt-14 sm:pt-20 lg:pt-24 pb-20 sm:pb-28">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {/* Header Row: Eyebrow, Heading, Paragraph & Action Pill */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-14">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#0284c7]">
                WHY CHOOSE US
              </div>

              {/* Main Section Headline */}
              <h2 className="mt-3 sm:mt-4 text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-[#071b30] leading-[1.12]">
                Hands-on training, the full drone{" "}
                <span className="text-[#0284c7]">expertise.</span>
              </h2>

              {/* Description Paragraph (from Image 2) */}
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl">
                We offer hands-on drone training designed specifically for farmers, helping you use the latest technology to boost your crop yields and make your farming more sustainable.
              </p>
            </div>


          </div>

          {/* Cards Grid (Image 1 card design: 01-05 numbering, crisp border, hover elevation, view capability link) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* ── CARD 01: Industry Expertise ── */}
            <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-400 tracking-wider">
                    01
                  </span>
                  {/* Icon: Hand holding 3 stars / Industry expertise */}
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#071b30] tracking-tight group-hover:text-[#0284c7] transition-colors">
                  Industry Expertise
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Our instructors are professionals with hands-on experience in both agriculture and drone technology specializing in helping crop monitoring and controlling pests.
                </p>
              </div>


            </div>

            {/* ── CARD 02: Customized Training Programs ── */}
            <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-400 tracking-wider">
                    02
                  </span>
                  {/* Icon: Presentation Screen / Training Programs */}
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12a2.25 2.25 0 002.25-2.25V3M3.75 3h16.5M3.75 3L2 1.5m18.25 1.5L22 1.5M12 16.5v4.5m-3.75 0h7.5" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9.75l2.25-2.25 2.25 2.25 3-3" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#071b30] tracking-tight group-hover:text-[#0284c7] transition-colors">
                  Customized Training Programs
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  We provide hands-on training programs designed for small farms and large agricultural businesses and ensure you get the right skills for your success.
                </p>
              </div>


            </div>

            {/* ── CARD 03: Hands-On Learning ── */}
            <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-400 tracking-wider">
                    03
                  </span>
                  {/* Icon: Graduation Cap & Hands-on flight */}
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#071b30] tracking-tight group-hover:text-[#0284c7] transition-colors">
                  Hands-On Learning
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Our hands-on training helps you gain confidence in flying drones directly on farms, so you&apos;re ready for real-world agricultural work.
                </p>
              </div>


            </div>

            {/* ── CARD 04: Data Processing (Starts on Left Corner of Row 2) ── */}
            <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-400 tracking-wider">
                    04
                  </span>
                  {/* Icon: Data Processing / Telemetry Analytics */}
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#071b30] tracking-tight group-hover:text-[#0284c7] transition-colors">
                  Data Processing
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Learn how to work with drone data to uncover useful information that helps farmers make smarter decisions for their crops.
                </p>
              </div>


            </div>

            {/* ── CARD 05: Certification (Next to Card 04 on Row 2) ── */}
            <div className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-400 tracking-wider">
                    05
                  </span>
                  {/* Icon: Certification / Award Diploma */}
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#071b30] tracking-tight group-hover:text-[#0284c7] transition-colors">
                  Certification
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  After finishing the course, you&apos;ll get a certificate that proves your expertise and helps you grow your skills in agricultural drone technology.
                </p>
              </div>


            </div>
          </div>
        </div>
      </section>

      {/* ── COURSES SHOWCASE SECTION (Image 1 layout with Image 2 & 3 data) ── */}
      <CoursesShowcaseSection />

      <Footer />
    </main>
  );
}
