"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Plus,
  CalendarDays,
  UtensilsCrossed,
  Image as ImageIcon,
  Settings,
} from "lucide-react";

 const quickActions = [
  {
    title: "New Reservation",
    href: "/admin/reservations/new/",
    icon: Plus,
    color: "bg-blue-500",
  },
  {
    title: "Reservations",
    href: "/admin/reservations",
    icon: CalendarDays,
    color: "bg-amber-500",
  },
  {
    title: "Manage Menu",
    href: "/admin/menu",
    icon: UtensilsCrossed,
    color: "bg-emerald-500",
  },
  {
    title: "Gallery",
    href: "/admin/gallery",
    icon: ImageIcon,
    color: "bg-pink-500",
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    color: "bg-slate-600",
  },
];

export default function QuickActions() {
     const pathname = usePathname();
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Quick Actions
        </h2>
        <p className="text-sm text-slate-500">
          Frequently used shortcuts
        </p>
      </div>
       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className={`group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
${
  pathname === action.href
    ? "bg-amber-50 border-amber-400"
    : "bg-slate-50 border-slate-200 hover:border-amber-300"
}`}
            >
              <div
                className={`w-14 h-14 rounded-2xl ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition`}
              >
                <Icon className="text-white" size={26} />
              </div>
               <h3 className="font-semibold text-slate-800">
                {action.title}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Open
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

