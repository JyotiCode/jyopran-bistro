import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "./component/LayoutWrapper";
// import "react-toastify/dist/ReactToastify.css";

// import TopNavbar from "./component/TopNavbar";
// import Navbar from "./component/Navbar";
// import Footer from "./component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
    default: "JyoPran Bistro | Best Restaurant in Patna",
    template: "%s | JyoPran Bistro",
  },

  description: "Enjoy delicious Indian, Chinese, and Continental cuisine at JyoPran Bistro in Patna. Reserve your table online for a memorable dining experience.",

   keywords: [
    "JyoPran Bistro",
    "Restaurant in Patna",
    "Best Restaurant Patna",
    "Family Restaurant",
    "Online Table Booking",
    "Fine Dining",
  ],

  authors: [{ name: "JyoPran Bistro" }],

  metadataBase: new URL("http://localhost:3000 "),
  
   robots: {
    index: true,
    follow: true,
  },

  openGraph: {
  title: "JyoPran Bistro | Best Restaurant in Patna",

  description:
    "Enjoy delicious Indian, Chinese and Continental cuisine at JyoPran Bistro. Book your table online today.",

  url: "https://www.jyopranbistro.com",

  siteName: "JyoPran Bistro",

  images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "JyoPran Bistro",
    },
  ],

  locale: "en_IN",

  type: "website",
},

twitter: {
  card: "summary_large_image",
  title: "JyoPran Bistro | Best Restaurant in Patna",
  description:
    "Enjoy delicious Indian, Chinese and Continental cuisine at JyoPran Bistro. Reserve your table online today.",
  images: ["/og-image.jpg"],
},

  icons:{
    icon:"/favicon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="flex-1">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
        </main>

        </body>
    </html>
  );
}
