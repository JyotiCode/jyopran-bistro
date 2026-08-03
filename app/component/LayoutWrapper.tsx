"use client";
import { usePathname } from "next/navigation";
import TopNavbar from "./TopNavbar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {

     const pathname = usePathname();

   const hideLayout =
    pathname.startsWith("/admin") ||
    pathname === "/sitemap" ||
    pathname === "/sitemap.html";

  return (
    <>
     {!hideLayout && (
        <div className="absolute top-0 left-0 w-full z-50">
          <TopNavbar />
          <Navbar />
        </div>
      )}
<main className="flex-1">{children}</main>
        

        {!hideLayout && <Footer />}
    </>
  );
}
