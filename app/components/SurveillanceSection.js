import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "SOORYADRISHTI 2",
    description: "AI human and vehicle tracking, detect-and-avoid stack and AES-256 encrypted link.",
    features: ["AI human & vehicle tracking", "Detect-and-avoid stack", "AES-256 encrypted link"],
    image: "/Gemini_Generated_Image_h5k39rh5k39rh5k3.png",
  },
  {
    name: "SHADOW",
    description: "Dual EO and thermal payload with onboard edge AI. True day and night coverage.",
    features: ["Dual EO & thermal payload", "Onboard edge AI", "Day & night coverage"],
    image: "/sav-img.png",
  },
];

export default function SurveillanceSection() {
  return (
    <section className="bg-slate-100 px-6 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="text-2xl font-extrabold text-[#07345c] sm:text-3xl">
          Field-proven surveillance
        </h2>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Defence & Security
        </p>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <article key={product.name} className="overflow-hidden bg-white">
              <div className="relative h-56 w-full bg-[#061a2b] sm:h-64">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-[#07345c]">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  {product.description}
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-1.5 text-[10px] font-medium leading-4 text-slate-600"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-blue-400 text-[9px] text-blue-500"
                      >
                        ✥
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`#${product.name.toLowerCase().replace(" ", "-")}`}
                  className="mt-3 inline-flex text-xs font-bold text-blue-500"
                >
                  LEARN MORE <span className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
