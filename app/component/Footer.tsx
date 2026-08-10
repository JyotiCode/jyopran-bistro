"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { ChevronRight } from "lucide-react";

interface Settings {
  restaurantName: string;
  footerdescription: string;
  address: string;
  email: string;
  phone: string;
  openingTime: string;
  closingTime: string;
  facebook: string;
  instagram: string;
  twitter: string;
}

export default function Footer() {
  const [settings, setSettings] = useState<Settings>({
    restaurantName: "",
    footerdescription: "",
    address: "",
    email: "",
    phone: "",
    openingTime: "",
    closingTime: "",
    facebook: "",
    instagram: "",
    twitter: "",
  });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  return (
    <footer className=" relative overflow-hidden bg-[#111] text-white">
      {/* Background */}
      <div
        className=" inset-0   relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/footer-bg.webp')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gray/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/*TOP BRANDING*/}

          <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 pt-10 sm:pt-12 pb-10 sm:pb-12">
            {/* Logo */}
            <Image
              src="/jyopran-logo.png"
              alt="JyoPran Bistro"
              width={280}
              height={100}
              className="mx-auto  w-[150px] sm:w-[180px] lg:w-[200px] xl:w-[210px] h-auto   "
            />

            {/* Description */}
            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-400">
              Premium dining experience with authentic flavours, elegant
              ambience, and unforgettable hospitality.
            </p>

            {/* Decorative Divider */}
            <div className="flex justify-center items-center gap-4 mt-3">
              <span className="w-10 sm:w-12 lg:w-16 h-px bg-yellow-500"></span>

              <div className="w-3 h-3 rotate-45 bg-yellow-500"></div>

              <span className="w-10 sm:w-12 lg:w-16 h-px bg-yellow-500"></span>
            </div>
          </div>

          {/*  MAIN CONTENT*/}
          <div className="max-w-6xl mx-auto px-6 ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-10 xl:gap-16 py-10 sm:py-14 lg:py-20 ">
              {/* Contact */}
              <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 sm:p-6 lg:p-8 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
                <h3
                  className="text-xl sm:text-2xl font-serif text-yellow-500
                text-center lg:text-start"
                >
                  Contact
                </h3>

                <div className="flex justify-center items-center lg:justify-start items-center gap-3 my-5">
                  <span className="w-10 h-px bg-yellow-500"></span>
                  <div className="w-2 h-2 rotate-45 bg-yellow-500"></div>
                  <span className="w-10 h-px bg-yellow-500"></span>
                </div>

                {/* Contact Items */}
                <div className="space-y-5 sm:space-y-7 mt-8">
                  <div className="flex items-start justify-center lg:justify-start gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 transition-all duration-300 group-hover:bg-yellow-500 flex items-center justify-center">
                      <MapPin
                        className="text-yellow-500 transition-colors duration-300 group-hover:text-black"
                        size={20}
                      />
                    </div>

                    <div>
                      <h4 className="font-semibold">Address</h4>
                      <a
                        href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.6268098240866!2d85.11292797361405!3d25.617314314559657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5828b506080f%3A0xfc77d50513e2f25c!2sBoring%20Rd%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1785760576283!5m2!1sen!2sin"
                        className="text-gray-400 text-sm sm:text-base now-wrap "
                      >
                        {settings.address}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start justify-center lg:justify-start gap-4">
                    <div className=" w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 transition-all duration-300 group-hover:bg-yellow-500 flex items-center justify-center">
                      <Mail
                        className="text-yellow-500 transition-colors duration-300 group-hover:text-black"
                        size={20}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <a
                        href="mailto:{settings.email}"
                        className="text-gray-400 text-sm sm:text-base now-wrap"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start justify-center lg:justify-start gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 transition-all duration-300 group-hover:bg-yellow-500 flex items-center justify-center">
                      <Phone
                        className="text-yellow-500 transition-colors duration-300 group-hover:text-black"
                        size={20}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold">Phone</h4>
                      <a
                        href="tel:{settings.phone}"
                        className="text-gray-400 text-sm sm:text-base now-wrap"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 sm:p-6 lg:p-8 text-left transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
                <h3 className="text-xl sm:text-2xl font-serif text-yellow-500 text-center lg:text-center">
                  Quick Links
                </h3>

                <div className="flex justify-center lg:justify-enditems-center gap-3 my-5">
                  <span className="w-10 h-px bg-yellow-500"></span>
                  <div className="w-2 h-2 rotate-45 bg-yellow-500"></div>
                  <span className="w-10 h-px bg-yellow-500"></span>
                </div>

                {/* Links */}

                <ul className="mt-8 space-y-4 sm:space-y-5 ">
                  {["Home", "About", "Menu", "Gallery", "Contact"].map(
                    (item) => (
                      <li key={item}>
                        <Link
                          href={
                            item === "Home" ? "/" : `/${item.toLowerCase()}`
                          }
                          className="inline-flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-yellow-500 transition duration-300 group"
                        >
                          <ChevronRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                          {item}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm  p-5 sm:p-6 lg:p-8 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
                <h3
                  className="text-2xl font-serif text-yellow-500
                text-center lg:text-end"
                >
                  Newsletter
                </h3>

                <div className="flex justify-center lg:justify-end items-center gap-3 my-5">
                  <span className="w-10 h-px bg-yellow-500"></span>
                  <div className="w-2 h-2 rotate-45 bg-yellow-500"></div>
                  <span className="w-10 h-px bg-yellow-500"></span>
                </div>

                {/* Newsletter */}
                <p className="text-sm sm:text-base leading-7 text-gray-400 mt-8 mb-6 max-w-sm ml-auto lg:ml-auto lg:mr-0 mx-auto">
                  Subscribe to receive our latest offers, events and exclusive
                  discounts.
                </p>

                <div className="max-w-sm ml-auto lg:ml-auto lg:mr-0 mx-auto">
                  <input
                    type="email"
                    aria-label="Email address"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-700 bg-transparent px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base outline-none focus:border-yellow-500"
                  />

                  <button className="mt-4 w-full rounded-lg bg-yellow-500 py-3 sm:py-4 text-sm sm:text-base font-semibold text-black transition hover:bg-yellow-400">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/*  SOCIAL ICONS*/}

          <div className="flex justify-center gap-4 sm:gap-6 py-5 max-w-6xl mx-auto ">
            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaFacebookF aria-hidden="true" />
            </a>

            <a
              href={settings.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
              className="w-11 h-11 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaInstagram aria-hidden="true" />
            </a>

            <a
              href={settings.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
              className="w-11 h-11 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition"
            >
              <FaXTwitter aria-hidden="true" />
            </a>
          </div>

          {/* COPYRIGHT*/}

          <div className="border-t border-gray-700 py-5 text-center text-xs sm:text-sm leading-6 text-gray-500 max-w-7xl mx-auto px-4">
            © 2026{" "}
            <span className="text-yellow-500">{settings.restaurantName}</span> .
            || All Rights Reserved | crafted by
            <Link
              href="https://github.com/JyotiCode"
              target="_blank"
              aria-label="Visit JyotiCode GitHub profile"
              className="text-yellow-500 underline"
            >
              {" "}
              JyotiCode
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
