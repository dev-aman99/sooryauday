import Header from "./Header";
import Link from "next/link";
import Footer from "./Footer";
import ProductImageCarousel from "./ProductImageCarousel";

export default function ProductPage({
  title,
  videoId,
  description,
  aboutTitle,
  aboutDescription,
  galleryImages,
}) {
  return (
    <>
      <main className="relative isolate min-h-svh overflow-hidden bg-[#07131e] text-white">
        {videoId ? (
          <iframe
            className="absolute left-1/2 top-1/2 z-0 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0`}
            title={`${title} product video`}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,_#264967_0%,_#102638_48%,_#07131e_100%)]"
          />
        )}

        <div aria-hidden="true" className="absolute inset-0 z-[1] bg-slate-950/30" />
        <Header />

        <nav
          aria-label="Breadcrumb"
          className="absolute inset-x-0 top-24 z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16"
        >
          <ol className="flex items-center gap-2 text-sm font-bold text-white drop-shadow-md sm:text-base">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">»</li>
            <li>
              <Link href="/#products" className="hover:underline">
                Product
              </Link>
            </li>
            <li aria-hidden="true">»</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>

        <section className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1440px] justify-center px-6 pt-40 text-center sm:px-10 lg:px-16">
          <div className="flex flex-col items-center">
            <h1 className="text-4xl font-medium uppercase leading-tight tracking-[0.04em] text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            {description && (
              <p className="mx-auto mt-4 max-w-xl text-base font-medium text-white drop-shadow-md sm:text-lg">
                {description}
              </p>
            )}
            {videoId && (
              <a
                href={`https://youtu.be/${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-500/80 px-6 text-sm font-semibold text-white shadow-md backdrop-blur transition-colors hover:bg-slate-600/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Watch Video <span aria-hidden="true">▶</span>
              </a>
            )}
          </div>
        </section>
      </main>
      {aboutDescription && (
        <section
          aria-labelledby="product-about-heading"
          className="bg-white px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
        >
          <div className="mx-auto max-w-[960px] text-center">
            <h2
              id="product-about-heading"
              className="text-3xl font-bold tracking-tight text-[#07345c] sm:text-4xl"
            >
              {aboutTitle}
            </h2>
            {galleryImages && galleryImages.length > 0 && (
              <div className="-mx-6 mt-8 sm:-mx-10 lg:-mx-16">
                <ProductImageCarousel slides={galleryImages} />
              </div>
            )}
            <p className="mx-auto mt-5 max-w-[800px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {aboutDescription}
            </p>
          </div>
        </section>
      )}
      <Footer />
    </>
  );
}
