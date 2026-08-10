import Link from "next/link";

interface BreadcrumbProps {
  title: string;
  path: string;
}

export default function Breadcrumb({ title, path }: BreadcrumbProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "http://localhost:3000",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: `http://localhost:3000${path}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <section
        className="relative h-[180px]
sm:h-[220px] md:h-[280px] lg:h-[340px] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: "url('/bread.png')",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-12 animate-fade-up ">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl lg:text-6xl font-serif text-white mb-4">
            {title}
          </h1>

          <div className="flex justify-center items-center gap-3 text-xs md:text-sm uppercase tracking-[2px] sm:tracking-[3px]">
            <Link
              href="/"
              className="text-yellow-500 transition-colors duration-300 hover:text-yellow-300"
            >
              Home
            </Link>

            <span className="text-gray-500">/</span>

            <span className="text-gray-400">{title}</span>
          </div>
        </div>
      </section>
    </>
  );
}
