import Breadcrumb from "../component/Breadcrumb";
import About from "./About";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  alternates: {
    canonical: "/about",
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
   <About className="bg-[#181512]" />
    </>
  );
}


