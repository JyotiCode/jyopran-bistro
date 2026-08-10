import React from "react";
import Breadcrumb from "../component/Breadcrumb";
import Gallery from "./Gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | JyoPran Bistro",
  description:
    "Explore the JyoPran Bistro gallery showcasing our delicious dishes, elegant interiors, and memorable dining experiences.",

  alternates: {
    canonical: "http://localhost:3000/gallery",
  },

  openGraph: {
    title: " Gallery | JyoPran Bistro",
    description:
      "Explore the JyoPran Bistro gallery showcasing our delicious dishes, elegant interiors, and memorable dining experiences.",
    url: "/gallery",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JyoPran Bistro Gallery",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Gallery | JyoPran Bistro",
    description:
      "Explore the JyoPran Bistro gallery showcasing our delicious dishes, elegant interiors, and memorable dining experiences.",
    images: ["/og-image.png"],
  },
};

export default function page() {
  return (
    <>
      <Breadcrumb title="Our gallery" path="/gallery" />
      <Gallery />
    </>
  );
}
