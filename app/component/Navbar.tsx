"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";

interface Settings {
  restaurantName: string;
}
interface NavbarProps {
  isScrolled: boolean;
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  const [settings, setSettings] = useState<Settings>({ restaurantName: "" });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Only on desktop
      if (window.innerWidth < 1024) return;

      const currentScrollY = window.scrollY;

      if (currentScrollY <= 50) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setShowNavbar(false);
      } else {
        // Scrolling up
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#0F172B] lg:bg-transparent transition-all duration-300
        ${showNavbar ? "translate-y-0" : "lg:-translate-y-full"}
        ${isScrolled ? "top-0 bg-[#0F172B]" : "top-12 bg-transparent"}`}>

        <div className="container mx-auto flex h-16 sm:h-18 lg:h-20 xl:h-24 max-w-7xl items-center px-4 sm:px-6 lg:px-8 xl:px-10">
          
          {/* logo */}
          <div className="flex-1 ">
            <Link href="/" className="flex items-center gap-3  ">
              <Image
                src="/jyopran-logo.png"
                alt={settings.restaurantName}
                width={280}
                height={100}
                priority
                className="  w-[120px] sm:w-[150px] lg:w-[180px] xl:w-[210px] h-auto  object-contain"
              />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:block flex-1 justify-center">
            <ul className="flex items-center gap-8 xl:gap-10 text-white uppercase text-sm tracking-widest">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`group relative pb-4 transition-colors duration-300 ${
                        isActive ? "text-yellow-400" : "hover:text-yellow-400"
                      }`}
                    >
                      {link.name}

                      <span
                        className={`absolute left-0 bottom-0 h-[2px] bg-yellow-500 transition-transform duration-300 origin-left ${
                          link.name.length > 6 ? "w-12" : "w-8"
                        } ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />

                      <span
                        className={`absolute right-0 bottom-0 h-[2px] bg-yellow-500 transition-transform duration-300 origin-right ${
                          link.name.length > 6 ? "w-12" : "w-8"
                        } ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Button */}
          <div className="flex flex-1 justify-end items-center">
            <Link href="/reservation">
              {" "}
              <button className="hidden lg:block  border border-yellow-500 px-6 xl:px-8 py-3 xl:py-4 text-sm xl:text-baseuppercase tracking-wider text-yellow-400 transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:text-black">
                Book A Table
              </button>
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="rounded-md p-2 text-white transition-colors duration-300 hover:bg-white/10 hover:text-yellow-400 lg:hidden"
            >
              <Menu className="w-7 h-7 sm:w-8 sm:h-8" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
