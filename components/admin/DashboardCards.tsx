import {
  CalendarDays,
  TableProperties,
  Clock3,
  Hourglass,
  CircleCheckBig,
  CircleX,
} from "lucide-react";
// import { TableProperties } from "lucide-react";

interface DashboardCardsProps {
  totalBookings: number;
  totalTables: number;
  availableTables: number;
  todayBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  cancelledBookings: number;
}

export default function DashboardCards({
  totalBookings,
  totalTables,
  availableTables,
  todayBookings,
  pendingBookings,
  approvedBookings,
  cancelledBookings,
}: DashboardCardsProps) {
  const mainCards = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-100",
      subtitle: "All reservations",
    },
    {
      title: "Total Tables",
      value: totalTables,
      icon: TableProperties,
      color: "text-purple-600",
      bg: "bg-purple-100",
      subtitle: "Restaurant capacity",
    },
    {
      title: "Available Tables",
      value: availableTables,
      icon: TableProperties,
      color: "text-green-600",
      bg: "bg-green-100",
      subtitle: "Ready to serve",
    },
    {
      title: "Today's Booking",
      value: todayBookings,
      icon: Clock3,
      color: "text-orange-600",
      bg: "bg-orange-100",
      subtitle: "Today's reservations",
    },
  ];

  //   const cards = [
  //   {
  //     title: "Total Bookings",
  //     value: totalBookings,
  //     icon: CalendarDays,
  //     color: "text-blue-600",
  //     bg: "bg-blue-100",
  //   },
  //   {
  //     title: "Total Tables",
  //     value: totalTables,
  //     icon: CalendarDays,
  //     color: "text-blue-600",
  //     bg: "bg-blue-100",
  //   },
  //   {
  //     title: "Available Tables",
  //     value: availableTables,
  //     icon: TableProperties,
  //     color: "text-green-600",
  //     bg: "bg-green-100",
  //   },
  //   {
  //     title: "Today's Bookings",
  //     value: todayBookings,
  //     icon: Clock3,
  //     color: "text-orange-600",
  //     bg: "bg-orange-100",
  //   },
  //   {
  //     title: "Pending",
  //     value: pendingBookings,
  //     icon: Hourglass,
  //     color: "text-yellow-600",
  //     bg: "bg-yellow-100",
  //   },
  //   {
  //     title: "Approved",
  //     value: approvedBookings,
  //     icon: CircleCheckBig,
  //     color: "text-emerald-600",
  //     bg: "bg-emerald-100",
  //   },
  //   {
  //     title: "Cancelled",
  //     value: cancelledBookings,
  //     icon: CircleX,
  //     color: "text-red-600",
  //     bg: "bg-red-100",
  //   },
  // ];

  const statusCards = [
    {
      title: "Pending",
      value: pendingBookings,
      icon: Hourglass,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Approved",
      value: approvedBookings,
      icon: CircleCheckBig,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Cancelled",
      value: cancelledBookings,
      icon: CircleX,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-50 ">
        {mainCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                {/* left side */}
                <div>
                  <p className="text-sm text-gray-500">{card.title}</p>

                  <h2 className={`text-4xl font-bold mt-2 ${card.color}`}>
                    {card.value}
                  </h2>

                  <p className="text-gray-400 text-sm mt-3">{card.subtitle}</p>
                </div>

                {/* Right side */}
                <div
                  className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center`}
                >
                  <Icon className={card.color} size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statusCards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl p-5 shadow-sm border ${card.color}`}
          >
            <p className="text-sm font-medium">{card.title}</p>

            <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
