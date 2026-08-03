

"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";


interface Booking {
  id: number;
  name: string;
  date: string;
  time: string;
  status: string;
}


export default function PendingNotification() {

  const [pendingBookings, setPendingBookings] = useState<Booking[]>([]);
  const [open, setOpen] = useState(false);


  useEffect(() => {

    const fetchBookings = () => {

      const data = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );


      const pending = data.filter(
        (booking: Booking) =>
          booking.status === "Pending"
      );


      setPendingBookings(pending);

    };


    fetchBookings();

    const interval = setInterval(fetchBookings, 5000);


    return () => clearInterval(interval);

  }, []);



  return (

    <div className="relative">

      {/* Bell Button */}

      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 hover:bg-gray-100 rounded-full"
      >

        <Bell size={24} />


        {pendingBookings.length > 0 && (

          <span
            className="
            absolute
            -top-1
            -right-1
            bg-red-500
            text-white
            text-xs
            w-5
            h-5
            rounded-full
            flex
            items-center
            justify-center
            "
          >
            {pendingBookings.length}
          </span>

        )}

      </button>



      {/* Dropdown */}

      {open && (

        <div
          className="
          absolute
          right-0
          mt-3
          w-80
          bg-white
          rounded-2xl
          shadow-xl
          border
          border-gray-200
          overflow-hidden
          z-50
          "
        >


          <div className="p-4 border-b">

            <h2 className="font-bold text-lg">
              Notifications
            </h2>

          </div>



          <div className="max-h-80 overflow-y-auto">


            {pendingBookings.length > 0 ? (

              pendingBookings.map((booking)=>(

                <div
                  key={booking.id}
                  className="
                  p-4
                  border-b
                  hover:bg-gray-50
                  "
                >

                  <h3 className="font-semibold text-gray-800">
                    {booking.name}
                  </h3>


                  <p className="text-sm text-gray-500">
                    New reservation request
                  </p>


                  <p className="text-xs text-gray-400 mt-1">
                    {booking.date} • {booking.time}
                  </p>


                </div>

              ))

            ):(

              <div className="p-6 text-center text-gray-500">
                No new notifications
              </div>

            )}


          </div>



          <Link
            href="/admin/reservations"
            className="
            block
            text-center
            p-3
            text-blue-600
            font-semibold
            hover:bg-blue-50
            "
          >
            View All Reservations
          </Link>


        </div>

      )}

    </div>

  );
}