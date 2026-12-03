import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Technology", href: "/#technology" },
  { label: "Products", href: "/#products" },
  { label: "Industries", href: "/#industries" },
  { label: "Innovation/IP", href: "/#innovation" },
];

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function IconYouTube() {
  return (
    <Image
      src="/youtube-play-transparent.png"
      alt=""
      width={20}
      height={16}
      className="h-4 w-5 object-contain"
    />
  );
}
function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0">
      <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3.1-1.3-5.7-3.9-7-7l2-2-2-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

const darkFooterLinks = [
  { label: "About", href: "/about" },
  { label: "Training & Education", href: "/training" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const footerProducts = [
  { label: "Spraycopter", href: "/product/spraycopter" },
  { label: "SooryaDrishti", href: "/product/sooryadrishti" },
  { label: "Spraycopter V2", href: "/product/spraycopter-v2" },
];

export default function Footer({ variant = "dark" }) {
  if (variant === "dark") {
    return (
      <footer id="contact" className="border-t border-white/40 bg-[#061b30] text-white">
        <div className="mx-auto grid max-w-[1344px] gap-8 px-6 py-7 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.7fr_1fr_0.9fr_1fr] lg:gap-10 lg:px-16">
          <div>
            <Link
              href="/"
              aria-label="Sooryauday Aerial Vehicles home"
              className="flex h-9 w-24 items-center overflow-hidden sm:h-11 sm:w-[132px]"
            >
              <Image
                src="/logo.png"
                alt="Sooryauday Aerial Vehicles"
                width={171}
                height={71}
                className="-translate-x-4 h-auto w-[124px] max-w-none brightness-0 invert sm:-translate-x-5 sm:w-[171px]"
              />
            </Link>
            <div className="mt-3 space-y-2 text-sm leading-5 text-white/90">
              <p className="flex items-start gap-2">
                <IconLocation />
                <span>
                  6-E, 6th Floor, Uppal&apos;s M6 Plaza,
                  <br />
                  Jasola District Centre, New Delhi 110025
                </span>
              </p>
              <a
                href="mailto:contact@sooryauday.com"
                className="flex items-center gap-2 hover:text-sky-300"
              >
                <IconEmail />
                contact@sooryauday.com
              </a>
              <a
                href="tel:+919045507550"
                className="flex items-center gap-2 hover:text-sky-300"
              >
                <IconPhone />
                +91 9045507550
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold">Useful links</h2>
            <nav className="mt-3 flex flex-col items-start gap-1.5">
              {darkFooterLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/90 hover:text-sky-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-base font-bold">Products</h2>
            <nav className="mt-3 flex flex-col items-start gap-1.5">
              {footerProducts.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/90 hover:text-sky-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-base font-bold">Social Media</h2>
            <div className="mt-3 flex gap-2">
              {[
                { label: "Facebook", Icon: IconFacebook, href: "https://www.linkedin.com/company/sooryauday-aerial-vehicles" },
                { label: "Instagram", Icon: IconInstagram, href: "https://www.linkedin.com/company/sooryauday-aerial-vehicles" },
                { label: "YouTube", Icon: IconYouTube, href: "https://www.linkedin.com/company/sooryauday-aerial-vehicles" },
                { label: "LinkedIn", Icon: IconLinkedIn, href: "https://www.linkedin.com/company/sooryauday-aerial-vehicles" },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-white/90 transition-colors hover:border-sky-300 hover:text-sky-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1344px] flex-col gap-2 border-t border-white/40 px-6 py-3 text-xs text-white/90 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>© 2024 SOORYAUDAY AERIAL VEHICLES PVT. LTD.</p>
          <a
            href="/quality-policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-300 transition-colors"
          >
            Policy
          </a>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">

        {/* Logo + copyright */}
        <div className="flex flex-col gap-2">
          <Link href="/" aria-label="Sooryauday Aerial Vehicles home" className="flex h-9 w-24 items-center overflow-hidden sm:h-11 sm:w-[132px]">
            <Image
              src="/logo.png"
              alt="Sooryauday Aerial Vehicles"
              width={171}
              height={71}
              className="-translate-x-4 h-auto w-[124px] max-w-none sm:-translate-x-5 sm:w-[171px]"
            />
          </Link>
          <p className="text-[10px] text-slate-400">© 2024 Sooryauday Aerial Vehicles. All rights reserved.</p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-semibold tracking-[0.06em] text-slate-600 transition-colors hover:text-sky-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Social + legal */}
        <div className="flex flex-col items-start gap-3 lg:items-end">
          {/* Social icons */}
          <div className="flex gap-3">
            <a
              href="https://www.linkedin.com/company/sooryauday-aerial-vehicles"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-sky-400 hover:text-sky-500"
            >
              <IconLinkedIn />
            </a>
            <a
              href="https://www.linkedin.com/company/sooryauday-aerial-vehicles"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-sky-400 hover:text-sky-500"
            >
              <IconYouTube />
            </a>
            <a
              href="https://www.linkedin.com/company/sooryauday-aerial-vehicles"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-sky-400 hover:text-sky-500"
            >
              <IconX />
            </a>
          </div>
          {/* Legal */}
          <div className="flex gap-4">
            <a
              href="/quality-policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-slate-400 hover:text-slate-600 transition-colors"
            >
              Policy
            </a>
            <Link href="#" className="text-[10px] text-slate-400 hover:text-slate-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

