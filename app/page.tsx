import Hero from "./hero/Hero";
import About from "./about/About";
import Menu from "./menu/Menu";
import Strengths from "./strengths/Strengths";
import SpecialDish from "./specialDish/SpecialDish"
import Gallery from "./gallery/Gallery";
import Reservation from "./reservation/Reservation";
import Faq from "./faq/Faq";
import Contact from "./contact/Contact"
import Script from "next/script";
import type { Metadata } from "next";

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "JyoPran Bistro",
  image: "http://localhost:3000/og-image.jpg",
  url: "http://localhost:3000",
  telephone: "+91 7321898831",
  email: "hello@jyopranbistro.com",
  servesCuisine: [
    "Indian",
    "Chinese",
    "Continental"
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN"
  },
  openingHours: "Mo-Su 10:00-23:00",
  priceRange: "₹₹"
};



// export const metadata: Metadata = {
//   title: "Home",
//   alternates: {
//     canonical: "/",
//   },
// };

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
    <Hero/>
    <About/>
    <Menu/>
    <Strengths/>
    <SpecialDish/>
    <Gallery/>
    <Reservation/>
    <Faq/>
    <Contact/>
    </>
  );
}
// export const metadata ={
//    title: "JyoPran Bistro",
//    description: "Best Resturant in Patna",
//  };

// export const viewport = {
//    width : "device-width",
//    initialScale: 1.0,
//  };
