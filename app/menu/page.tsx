import React from "react";
import Breadcrumb from "../component/Breadcrumb";
import Menu from "./Menu";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | JyoPran Bistro",
  description:
    "Explore the JyoPran Bistro menu featuring authentic Indian, Chinese, and Continental dishes, refreshing beverages, delicious desserts, and our chef's special creations.",
  alternates: {
    canonical: "/menu",
  },

  openGraph: {
    title: "Menu | JyoPran Bistro",
    description:
      "Explore the JyoPran Bistro menu featuring authentic Indian, Chinese, and Continental dishes, refreshing beverages, delicious desserts, and our chef's special creations.",
    url: "/menu",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JyoPran Bistro Menu",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Menu | JyoPran Bistro",
    description:
      "Explore the JyoPran Bistro menu featuring authentic Indian, Chinese, and Continental dishes, refreshing beverages, delicious desserts, and our chef's special creations.",
    images: ["/og-image.png"],
  },
};

export default function page() {
  return (
    <>
      <Breadcrumb title="Our Menu" path="menu" />
      <Menu />
    </>
  );
}
