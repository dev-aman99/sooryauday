import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Header from "../components/Header";

function ContactIcon({ type }) {
  if (type === "phone") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-sky-300">
        <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3.1-1.3-5.7-3.9-7-7l2-2-2-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-sky-300">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-sky-300">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export const metadata = {
  title: "Contact | Sooryauday",
  description: "Contact Sooryauday Aerial Vehicles.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section
        aria-label="Contact Sooryauday banner"
        className="relative mt-20 h-[180px] overflow-hidden sm:h-[250px] lg:h-[320px]"
      >
        <Image
          src="/about-banner.webp"
          alt="A Sooryauday drone flying over a green field"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#061b30]/35" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="text-3xl font-extrabold tracking-[-0.03em] drop-shadow-md sm:text-4xl lg:text-5xl">
            Contact Us
          </h1>
          <p className="mt-2 text-xs font-medium sm:text-sm">
            <Link href="/" className="transition-colors hover:text-sky-300">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>Contact</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1344px] px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-md bg-[#061b30] p-6 text-white sm:p-8">
            <h2 className="text-xl font-bold">Contact information</h2>
            <div className="mb-4 mt-2 h-1 w-10 bg-sky-300" />

            <div className="divide-y divide-white/25">
              <a
                href="tel:+919045507550"
                className="flex gap-4 py-4 text-sm transition-colors hover:text-sky-300"
              >
                <ContactIcon type="phone" />
                <span>
                  <span className="block text-xs text-white/70">Phone number</span>
                  +91 9045507550
                </span>
              </a>
              <a
                href="mailto:contact@sooryauday.com"
                className="flex gap-4 py-4 text-sm transition-colors hover:text-sky-300"
              >
                <ContactIcon type="email" />
                <span>
                  <span className="block text-xs text-white/70">Email address</span>
                  contact@sooryauday.com
                </span>
              </a>
              <div className="flex gap-4 py-4 text-sm">
                <ContactIcon type="location" />
                <span>
                  <span className="block text-xs text-white/70">Address info</span>
                  6-E, 6th Floor, Uppal&apos;s M6 Plaza,
                  <br />
                  Jasola District Centre, New Delhi 110025
                </span>
              </div>
            </div>
          </aside>

          <div>
            <h2 className="text-xl font-extrabold text-[#07345c]">
              Send us a message
            </h2>
            <ContactForm />
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-extrabold text-[#07345c]">
            Find us in New Delhi
          </h2>
          <div className="mb-3 mt-2 h-1 w-10 bg-sky-300" />
          <iframe
            title="Map to Sooryauday Aerial Vehicles in Jasola, New Delhi"
            src="https://maps.google.com/maps?q=Uppal%27s%20M6%20Plaza%2C%20Jasola%20District%20Centre%2C%20New%20Delhi&output=embed"
            className="h-[240px] w-full border-0 sm:h-[280px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href="https://www.google.com/maps/search/?api=1&query=Uppal%27s%20M6%20Plaza%2C%20Jasola%20District%20Centre%2C%20New%20Delhi"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-10 items-center gap-2 bg-[#07345c] px-4 text-xs font-bold text-white transition-colors hover:bg-[#0a477b]"
          >
            Get directions <span aria-hidden="true">→</span>
          </a>
        </section>
      </section>

      <Footer variant="dark" />
    </main>
  );
}
