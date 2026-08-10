import Hero from "./component/Hero";
import About from "./about/About";
import Menu from "./menu/Menu";
import Strengths from "./component/Strengths";
import SpecialDish from "./component/SpecialDish";
import Gallery from "./gallery/Gallery";
import Reservation from "./reservation/Reservation";
import Faq from "./component/Faq";
import Contact from "./contact/Contact";
import Script from "next/script";
import type { Metadata } from "next";

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "JyoPran Bistro",
  image: "http://localhost:3000/og-image.png",
  url: "http://localhost:3000",
  telephone: "+91 7321898831",
  email: "hello@jyopranbistro.com",
  servesCuisine: ["Indian", "Chinese", "Continental"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 10:00-23:00",
  priceRange: "₹₹",
};

export const metadata: Metadata = {
  title: "Home | JyoPran Bistro",

  description:
    "Welcome to JyoPran Bistro, one of the best restaurants in Patna. Enjoy authentic Indian, Chinese, and Continental cuisine, reserve your table online, and experience exceptional hospitality.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Home | JyoPran Bistro",
    description:
      "Welcome to JyoPran Bistro, one of the best restaurants in Patna. Enjoy authentic Indian, Chinese, and Continental cuisine, reserve your table online, and experience exceptional hospitality.",
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JyoPran Bistro - Best Restaurant in Patna",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Home | JyoPran Bistro",
    description:
      "Welcome to JyoPran Bistro, one of the best restaurants in Patna. Enjoy authentic Indian, Chinese, and Continental cuisine, reserve your table online, and experience exceptional hospitality.",
    images: ["/og-image.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need a reservation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Reservations are recommended, especially on weekends. You can reserve your table online through our website.",
      },
    },
    {
      "@type": "Question",
      name: "What cuisines do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We serve Indian, Chinese and Continental cuisine.",
      },
    },
    {
      "@type": "Question",
      name: "What are your opening hours?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We are open daily from 10:00 AM to 11:00 PM.",
      },
    },
    {
      "@type": "Question",
      name: "Where is JyoPran Bistro located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JyoPran Bistro is located in Patna, Bihar.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* Restaurant Schema */}
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(restaurantSchema),
        }}
      />
      
      {/* FAQ Schema */}
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <Hero />
      <About />
      <Menu />
      <Strengths />
      <SpecialDish />
      <Gallery />
      <Reservation />
      <Faq />
      <Contact />
    </>
  );
}

