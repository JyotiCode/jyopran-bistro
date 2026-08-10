"use client";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Search, Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import PendingNotification from "@/components/admin/PendingNotification";
import { User, Settings, LogOut, KeyRound, ChevronDown } from "lucide-react";

interface AdminProfile {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  image: string;
}

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  const pathname = usePathname();

  const router = useRouter();

  const [profile, setProfile] = useState<AdminProfile>({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    role: "",
    image: "",
  });
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    async function getProfile() {
      const response = await fetch("/data/admin.json");
      const data = await response.json();

      setProfile(data);
    }

    getProfile();
  }, []);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);

        setTimeout(() => {
          router.push("/admin/login");
        }, 1000);
      }
    } catch (error) {
      console.error(error);
      toast.error("Logout failed");
    }
  };

  const pageTitles: Record<string, string> = {
    "/admin/dashboard": "Dashboard",
    "/admin/reservations": "Reservations",
    "/admin/menu": "Menu Management",
    "/admin/gallery": "Gallery",
    "/admin/special-dish": "Special Dish",
    "/admin/settings": "Restaurant Settings",
    "/admin/profile": "My Profile",
    "/admin/change-password": "Change Password",
    "/admin/account-settings": "Account Settings",
  };

  const pageTitle = pageTitles[pathname] || "Admin Dashboard";

  return (
    <header
      className={`fixed top-0 left-0  right-0 h-20 bg-white shadow-md flex items-center justify-between px-8 z-50 transition-all duration-300 ${sidebarOpen ? "lg:left-64" : "lg:left-16"}`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu size={24} />
        </button>

        <h2 className="text-2xl font-bold text-gray-800">{pageTitle}</h2>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-lg border outline-none w-72"
          />
        </div>

        <PendingNotification />

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-100 transition"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={profile.image}
                width={40}
                height={40}
                alt="Admin"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-left">
              <h3 className="font-semibold">{profile.fullName}</h3>

              <p className="text-xs text-gray-500 text-center">
                {profile.role}
              </p>
            </div>

            <ChevronDown
              size={18}
              className={`transition-transform ${
                showProfileMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-60 bg-white rounded-xl shadow-xl border z-50 overflow-hidden">
              <Link
                href="/admin/profile"
                onClick={() => console.log("Profile clicked")}
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100"
              >
                <User size={18} />
                <span>My Profile</span>
              </Link>

              <Link
                href="/admin/account-settings"
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100"
              >
                <Settings size={18} />
                <span>Account Settings</span>
              </Link>

              <Link
                href="/admin/change-password"
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100 transition"
              >
                <KeyRound size={18} />
                <span>Change Password</span>
              </Link>

              <div className="border-t" />

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
