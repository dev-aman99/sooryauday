import Image from "next/image";

const partners = [
  "imgi_19_mahrishi.jpg",
  "kribhco.jpg",
  "imgi_17_dpiit.jpg",
  "imgi_16_dfi.jpg",
  "imgi_15_akgec.jpg",
  "imgi_14_tql_logo.jpg",
  "imgi_13_siicc.jpg",
  "imgi_12_shp.jpg",
  "imgi_11_updesco.jpg",
  "imgi_10_msme.jpg",
];

export default function PartnersSection() {
  return (
    <section className="bg-slate-50 px-6 py-14 sm:px-10 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-[720px]">
          
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#07345c] sm:text-5xl">
            Our Trusted Partners
          </h2>
          <p className="mt-4 max-w-[700px] text-base leading-7 text-[#07345c] sm:text-lg">
            SooryaUday has the ability to perform a wide range of tasks,
            making it an indispensable tool for various industries.
          </p>
        </div>

        <div className="mt-12 overflow-hidden">
          <div className="partner-marquee flex w-max gap-5 sm:gap-8">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="relative flex h-32 w-72 shrink-0 items-center justify-center bg-white px-5 sm:h-36 sm:w-80"
              >
                <Image
                  src={`/partner/${partner}`}
                  alt={index < partners.length ? "Partner logo" : ""}
                  fill
                  sizes="256px"
                  className="object-contain p-4"
                  aria-hidden={index >= partners.length}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
