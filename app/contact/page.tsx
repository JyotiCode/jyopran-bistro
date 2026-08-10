import Breadcrumb from "../component/Breadcrumb";
import Contact from "./Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | JyoPran Bistro",
  description:
    "Contact JyoPran Bistro for table reservations, inquiries, or feedback. Find our address, phone number, email, and opening hours in Patna.",
  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact | JyoPran Bistro",
    description:
      "Contact JyoPran Bistro for table reservations, inquiries, or feedback. Find our address, phone number, email, and opening hours in Patna.",
    url: "/contact",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact JyoPran Bistro",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact | JyoPran Bistro",
    description:
      "Contact JyoPran Bistro for table reservations, inquiries, or feedback. Find our address, phone number, email, and opening hours in Patna.",
    images: ["/og-image.png"],
  },
};

export default function page() {
  return (
    <div>
      <Breadcrumb title="Contact Us" path="/contact" />
      <Contact />
    </div>
  );
}
