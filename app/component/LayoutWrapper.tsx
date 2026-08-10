"use client";
import { usePathname } from "next/navigation";
import TopNavbar from "./TopNavbar";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname();

  const hideLayout =
    pathname.startsWith("/admin") ||
    pathname === "/sitemap" ||
    pathname === "/sitemap.html";

  return (
    <>
      {!hideLayout && (
        <div>
          <TopNavbar isScrolled={isScrolled} />
          <Navbar isScrolled={isScrolled} />
        </div>
      )}
      <main className="flex-1">{children}</main>

      {!hideLayout && <Footer />}
    </>
  );
}
