import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutGallery from "../components/AboutGallery";
import VisionMissionSection from "../components/VisionMissionSection";
import AboutIntroImages from "../components/AboutIntroImages";

const leaders = [
  { name: "Mr. Uday Narang", role: "Founder and Chairman", image: "/team/1.webp" },
  { name: "Mr. Kushal Muchhal", role: "Chief Financial Officer", image: "/team/2.webp" },
  { name: "Mr. Richard Gerstenberg", role: "Head of Strategy", image: "/team/3.webp" },
  { name: "Mr. Gary Donald Neal", role: "Head of Operations", image: "/team/4.webp" },
];

const teams = [
  {
    role: "R&D Head",
    image: "/head/team-2.webp",
    description:
      "Rohit Pandey, R&D Head at SooryaUday Aerial Vehicle Pvt Ltd, brings 11 years of experience in robotics and design, with expertise in drone technology and AI. Holding advanced degrees in Computer Integrated Manufacturing and Mechanical Engineering, he leads strategic projects and collaborations, driving innovation in the company’s drone technology.",
  },
  {
    role: "Software Head",
    image: "/head/team-3.webp",
    description:
      "Rohan More, Software Head at SooryaUday Aerial Vehicle Pvt Ltd, holds a Master’s in Mechatronics from VIT University and has 6 years of experience in collaborative robotics and UAVs. His role mechatronics bridges and advanced software development, driving innovative automation solutions for the company.",
  },
];

const partners = [
  { src: "/partner/imgi_14_tql_logo.jpg", alt: "TQCert A TATA Enterprise" },
  { src: "/partner/imgi_15_akgec.jpg", alt: "AKGEC" },
  { src: "/partner/imgi_16_dfi.jpg", alt: "Drone Federation of India" },
  { src: "/partner/imgi_17_dpiit.jpg", alt: "DPIIT" },
  { src: "/kribhco.jpg", alt: "KRIBHCO" },
  { src: "/partner/imgi_19_mahrishi.jpg", alt: "Maharishi University" },
];

function VisionIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 shrink-0 text-sky-300"
    >
      <path
        d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

function MissionIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 shrink-0 text-sky-300"
    >
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="3" />
      <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="3" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
    </svg>
  );
}

function SectionHeading({ eyebrow, children }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-600">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#07345c] sm:text-4xl">
        {children}
      </h2>
      <div className="mt-4 h-1 w-12 bg-sky-300" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section
        aria-label="About Sooryauday banner"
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
            About Sooryauday
          </h1>
          <p className="mt-2 text-xs font-medium sm:text-sm">
            <Link href="/" className="transition-colors hover:text-sky-300">
              Home
            </Link>
            
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>About</span>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-16 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-600">
            <span
              aria-hidden="true"
              className="mr-2 inline-block h-0.5 w-6 align-middle bg-sky-300"
            />
            The future is now
          </p>
          <h1 className="mt-3 max-w-[600px] text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#07345c] sm:text-4xl lg:text-5xl">
            Introducing the
            <br />
            revolutionary
            <br />
            <span className="text-sky-300">Sooryauday</span>
          </h1>
          <p className="mt-5 max-w-[580px] text-sm leading-6 text-slate-700 sm:text-base">
            Established in March 2023, SAV is revolutionizing the unmanned vehicles sector with cutting-edge drone technology. Our innovations are set to transform Agriculture, Defense, Logistics and Public Services, emphasizing unprecedented speed, reliability and environmental sustainability.
          </p>
          <p className="mt-4 max-w-[580px] text-sm leading-6 text-slate-700 sm:text-base">
          Committed to setting new industry standards, SAV is leading the way in advancing the future of unmanned vehicle technology.
          </p>
          <Image
            src="/iso.webp"
            alt="ISO 9001:2015 certified company"
            width={96}
            height={96}
            className="mt-4 h-28 w-28 object-contain sm:h-32 sm:w-32"
          />
        </div>
        <AboutIntroImages />

      </section>

      <VisionMissionSection />

      <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-5 sm:grid-cols-2 sm:items-end">
          <SectionHeading eyebrow="Our leaders">Leadership Team</SectionHeading>
          <p className="text-sm leading-6 text-slate-700">
          The leaders of our business have an unparalleled reputation for delivering first-class industry solutions through continued innovation. The growth of SOORYAUDAY can only be attributed to the excellent leadership skills displayed by them.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {leaders.map((leader) => (
            <article key={leader.name}>
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100"
              >
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#07345c] sm:text-base">
                {leader.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {leader.role}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1344px]">
          <div className="grid gap-5 sm:grid-cols-2 sm:items-end">
            <SectionHeading eyebrow="Executive leaders">
              Our Executive Team
            </SectionHeading>
            <p className="text-sm leading-6 text-slate-700">
              Our executive team is made up of individuals, each with a unique
              background and the expertise to fulfill their roles. Our
              executive leaders make sure that SOORYAUDAY runs effectively and
              that our customers and employees receive all the tools they need
              to succeed.
            </p>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {teams.map((team) => (
              <article
                key={team.role}
                className="grid overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-[40%_60%]"
              >
                <div className="relative min-h-48 bg-slate-100 sm:min-h-56">
                  <Image
                    src={team.image}
                    alt={team.role}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold text-[#07345c]">
                    {team.role}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {team.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Our partners" className="bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <div className="mx-auto grid max-w-[1344px] grid-cols-3 items-center gap-5 sm:grid-cols-6 sm:gap-8">
          {partners.map((partner) => (
            <div key={partner.src} className="relative h-16 sm:h-24">
              <Image
                src={partner.src}
                alt={partner.alt}
                fill
                sizes="(max-width: 640px) 30vw, 200px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      <AboutGallery />

      <Footer variant="dark" />
    </main>
  );
}
