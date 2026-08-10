import Breadcrumb from "../component/Breadcrumb";
import About from "./About";
import type { Metadata } from "next";

export const metadata: Metadata = {  
  title: "About | JyoPran Bistro",
  description:
      "Learn about JyoPran Bistro, our passion for serving authentic Indian, Chinese, and Continental cuisine, our dedicated chefs, and our commitment to creating memorable dining experiences.",
  alternates: {
    canonical: "/about",
  },

   openGraph: {
    title: "About | JyoPran Bistro",
    description:
      "Learn about JyoPran Bistro, our passion for serving authentic Indian, Chinese, and Continental cuisine, our dedicated chefs, and our commitment to creating memorable dining experiences.",
    url: "/about",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About JyoPran Bistro",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About | JyoPran Bistro",
    description:
      "Learn about JyoPran Bistro, our passion for serving authentic Indian, Chinese, and Continental cuisine, our dedicated chefs, and our commitment to creating memorable dining experiences.",
    images: ["/og-image.png"],
  },
};

// const breadcrumbSchema = {
//   "@context": "https://schema.org",
//   "@type": "BreadcrumbList",
//   itemListElement: [
//     {
//       "@type": "ListItem",
//       position: 1,
//       name: "Home",
//       item: "http://localhost:3000",
//     },
//     {
//       "@type": "ListItem",
//       position: 2,
//       name: "About",
//       item: "http://localhost:3000/about",
//     },
//   ],
// };

export default function page() {
  return (
    <>

    {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      /> */}
      
   <Breadcrumb title="About Us"   path="/about"/>
   <About  />
    </>
  );
}


