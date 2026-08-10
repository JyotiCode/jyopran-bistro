"use client";
import { useRouter } from "next/navigation";

import { Clock3, CalendarDays } from "lucide-react";

interface Booking {
  id: number;
  name: string;
  date: string;
  time: string;
  status: string;
}

interface Props {
  bookings: Booking[];
}

export default function RecentReservations({ bookings }: Props) {
  const router = useRouter();

  const latest = [...bookings].reverse().slice(0, 5);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-200 p-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Recent Reservations
          </h2>

          <p className="text-sm text-gray-500">Latest customer bookings</p>
        </div>

        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
          <CalendarDays className="text-amber-600" size={20} />
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {latest.length > 0 ? (
          latest.map((booking) => (
            <div
              key={booking.id}
              className="flex justify-between items-center p-4 rounded-2xl hover:bg-gray-50 transition-all duration-300"
            >
              {/* Left */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-bold flex items-center justify-center">
                  {booking.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="font-medium">{booking.name}</h3>

                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      {booking.date}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={14} />
                      {booking.time}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status */}
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                  booking.status,
                )}`}
              >
                {booking.status}
              </span>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <CalendarDays size={50} className="text-gray-300 mb-4" />

            <h3 className="text-lg font-semibold text-gray-700">
              No Recent Reservations
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              New reservations will appear here.
            </p>
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="flex justify-center align-center">
        {latest.length > 0 && (
          <button
            onClick={() => router.push("/admin/reservations")}
            className="mt-6  p-4 rounded-xl bg-gray-200 hover:bg-gray-500  transition font-semibold text-gray-700"
          >
            View All Reservations
          </button>
        )}
      </div>
    </div>
  );
}
