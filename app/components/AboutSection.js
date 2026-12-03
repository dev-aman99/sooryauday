import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white pt-6 sm:pt-8 lg:pt-10">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[47%_53%]">
        <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-16 lg:py-10">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-300">
            About us
          </p>
          <h2 className="mt-3 max-w-[620px] text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#07345c] sm:text-4xl">
            Precision-built aerial systems. Engineered in India.
          </h2>
          <p className="mt-3 max-w-[570px] text-xs leading-5 text-[#07345c] sm:text-sm">
           Designed in India, our autonomous UAVs combine indigenous engineering and field-tested technology for agriculture and defence, backed by 57+ years of group legacy and a commitment to innovation.
          </p>
          <Link
            href="#story"
            className="mt-5 inline-flex h-10 w-fit items-center gap-3 bg-sky-100 px-5 text-[11px] font-bold text-[#07345c] transition-colors hover:bg-sky-200"
          >
            OUR STORY <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="relative flex h-[280px] items-center justify-center overflow-hidden sm:h-[320px] lg:h-full lg:min-h-[320px]">
          <Image
            src="/about.png"
            alt="Aerial drone designed for precision operations"
            fill
            sizes="100vw"
            className="object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
}
