import React from "react";
import Breadcrumb from "../component/Breadcrumb";
import Reservation from "./Reservation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Table | JyoPran Bistro",
  description:
    "Reserve your table online at JyoPran Bistro in Patna. Enjoy a seamless dining experience with authentic Indian, Chinese, and Continental cuisine for family dinners, celebrations, and special occasions.",

  alternates: {
    canonical: "/reservation",
  },

  openGraph: {
    title: "Book a Table | JyoPran Bistro",
    description:
      "Reserve your table online at JyoPran Bistro in Patna. Enjoy a seamless dining experience with authentic Indian, Chinese, and Continental cuisine for family dinners, celebrations, and special occasions.",
    url: "/reservation",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Book a Table at JyoPran Bistro",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Book a Table | JyoPran Bistro",
    description:
      "Reserve your table online at JyoPran Bistro in Patna. Enjoy a seamless dining experience with authentic Indian, Chinese, and Continental cuisine for family dinners, celebrations, and special occasions.",
    images: ["/og-image.png"],
  },
};

export default function page() {
  return (
    <>
      <Breadcrumb title="Our Reservation" path="/reservation" />
      <Reservation />
    </>
  );
}
