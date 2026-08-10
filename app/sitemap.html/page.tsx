import Link from "next/link";

export default function SitemapPage() {
  const pages = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Book a Table", href: "/reservation" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <main
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/Res-slider-1.jpg')" }}
    >
      <div className="absolute inset-0 bg-gray/70" />

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-16">
        <div className="w-full max-w-3xl rounded-2xl border border-yellow-500/30 bg-black/50 backdrop-blur-md p-6 sm:p-8 md:p-10 shadow-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-yellow-400 mb-4">
            Sitemap
          </h1>

          <p className="text-center text-gray-300 text-sm sm:text-base leading-7 mb-10">
            Welcome to the sitemap of Jyopran Bistro. Here is a list of all the
            important pages on our website.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="flex items-center gap-2  rounded-lg border border-yellow-500/30 bg-white/5 px-5 py-4 text-white transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
              >
                <span className="mr-2 text-yellow-400 hover:text-black">•</span>
                <span>{page.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
