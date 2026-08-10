"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Image as ImageIcon,
  UtensilsCrossed,
  Settings,
  LogOut,
  Soup,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Reservations",
    href: "/admin/reservations",
    icon: CalendarDays,
  },
  {
    title: "Menu",
    href: "/admin/menu",
    icon: UtensilsCrossed,
  },
  {
    title: "Special Dish",
    href: "/admin/special-dish",
    icon: Soup,
  },
  {
    title: "Gallery",
    href: "/admin/gallery",
    icon: ImageIcon,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ sidebarOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    router.push("/admin/login");
  };

  return (
    <aside
      className={`fixed left-0 top-0  h-screen bg-[#111827] text-white shadow-xl  transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"}`}
    >
      <div className="h-20 flex items-center justify-center border-b border-gray-700">
        {/* logo */}
        <Link href="/">
          {sidebarOpen ? (
            <Image
              src="/logo.png"
              alt="JyoPran Bistro"
              width={170}
              height={60}
              className="object-contain transition-all duration-300"
            />
          ) : (
            <Image
              src="/favicon.png"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain transition-all duration-300"
            />
          )}
        </Link>
      </div>

      <nav className="p-5 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center transition-all duration-300
    ${
      sidebarOpen
        ? `justify-start gap-3 px-3 py-3 rounded-xl ${
            pathname === item.href
              ? "bg-yellow-500 text-black"
              : "hover:bg-gray-700"
          }`
        : "justify-center py-3"
    }`}
            >
              <div
                className={`flex items-center justify-center transition-all duration-300
    ${!sidebarOpen ? "w-6 h-6  rounded-full" : ""}
    ${!sidebarOpen && pathname === item.href ? "bg-yellow-500 text-black" : ""}
    ${
      !sidebarOpen && pathname !== item.href
        ? "hover:bg-gray-700 text-white"
        : ""
    }`}
              >
                <Icon size={22} />
              </div>
              {sidebarOpen && (
                <span className="whitespace-nowrap">{item.title}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-5 w-full px-5">
        <button
          onClick={handleLogout}
          className={`flex items-center ${
            sidebarOpen
              ? "justify-start gap-3 px-3 py-3"
              : "justify-center py-3"
          } rounded-xl hover:bg-red-500 transition-all duration-300 w-full`}
        >
          <LogOut size={22} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
