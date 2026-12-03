import Image from "next/image";
import Link from "next/link";
import Menu from "./Menu";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-sm">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-16"
      >
        <Link
          href="/"
          aria-label="Sooryauday Aerial Vehicles home"
          className="flex h-9 w-24 shrink-0 items-center overflow-hidden bg-transparent sm:h-11 sm:w-[132px]"
        >
          <Image
            src="/logo.png"
            alt="Sooryauday Aerial Vehicles"
            width={171}
            height={71}
            priority
            className="-translate-x-4 -translate-y-0.5 h-auto w-[124px] max-w-none sm:-translate-x-5 sm:w-[171px]"
          />
        </Link>
        <Menu />
      </nav>
    </header>
  );
}
