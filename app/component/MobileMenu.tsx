"use client";

import Link from "next/link";
import Image from "next/image";
import { XIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface Settings {
  restaurantName: string;
  address: string;
  openingTime: string;
  closingTime: string;
  email: string;
  phone: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [settings, setSettings] = useState<Settings>({
    restaurantName: "",
    address: "",
    openingTime: "",
    closingTime: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    //React Fragment
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      ></div>

      {/* Sidebar */}
      <aside
        id="mobile-menu"
        className={`fixed top-0 left-0 h-screen w-80 bg-[#111111] z-50 transform transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <Image
            src="/jyopran-logo.png"
            alt={settings.restaurantName}
            width={170}
            height={60}
          />

          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-md"
          >
            <XIcon className="text-white hover:text-yellow-500" />
          </button>
        </div>
        <div className="border-b border-gray-700"></div>

        {/* Navigation */}
        <nav className="mt-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center px-8 py-4 text-white border-b border-gray-800 hover:text-yellow-500 transition"
            >
              <span className="mr-3 text-yellow-500"></span>

              {link.name}
            </Link>
          ))}
        </nav>

        {/* Visit Us */}
        <div className="mt-14 px-8 text-center">
          <h2 className="text-white text-3xl font-serif">Visit Us</h2>

          <p className="text-gray-400 mt-6">{settings.address}</p>

          <p className="text-gray-400">India</p>
          <p className="text-gray-400 mt-5">Open:</p>

          <p className="text-white">
            {settings.openingTime} – {settings.closingTime}
          </p>

          <p className="text-gray-400 mt-5">{settings.email}</p>

          <div className="w-10 h-px bg-yellow-500 mx-auto my-8"></div>

          <h3 className="text-white">Booking Request</h3>

          <p className="text-yellow-500 text-2xl font-semibold mt-3">
            {" "}
            {settings.phone}
          </p>
        </div>
      </aside>
    </>
  );
}
