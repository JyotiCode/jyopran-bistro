"use client";
import { useEffect, useState } from "react";
import { MapPin, Clock3, Phone } from "lucide-react";

interface Settings {
  address: string;
  openingTime: string;
  closingTime: string;
  phone: string;
}
interface TopNavbarProps {
  isScrolled: boolean;
}

export default function TopNavbar({ isScrolled }: TopNavbarProps) {
  const [settings, setSettings] = useState<Settings>({
    address: "",
    openingTime: "",
    closingTime: "",
    phone: "",
  });
  

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  return (
    <div
      className={`hidden lg:block w-full bg-[#0F172B]  border-b border-gray-700 text-gray-300 text-xs
        xl:text-sm
        2xl:text-base overflow-hidden transition-all duration-300 mx-auto
      ${
        isScrolled
          ? "max-h-0 opacity-0 border-b-0"
          : "max-h-16 opacity-100 border-b border-gray-700 "
      }`}
    >
      <div className="mx-auto flex  w-full max-w-7xl
          max-w-7xl
          2xl:max-w-[1400px] items-center justify-between px-6 lg:px-8 xl:px-10 2xl:px-12 py-3  min-h-10
          xl:min-h-11
          2xl:min-h-12 gap-4
          xl:gap-6
          2xl:gap-10">
        {/* Address */}
        <div className="flex items-center gap-2 xl:gap-3 min-w-0">
          <MapPin className="w-4 h-4 text-yellow-500 flex-shrink-0" />
          <span className="truncate max-w-sm xl:max-w-lg">
            {" "}
            {settings.address}
          </span>
        </div>

        {/* Opening Hours */}
        <div className="hidden md:flex items-center gap-2 xl:gap-3">
          <Clock3 className="w-4 h-4 text-yellow-500 flex-shrink-0" />
          <span>
            Daily : {settings.openingTime} - {settings.closingTime}
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 xl:gap-3 whitespace-nowrap">
          <Phone className="w-4 h-4 text-yellow-500 flex-shrink-0" />
          <span>{settings.phone}</span>
        </div>
      </div>
    </div>
  );
}
