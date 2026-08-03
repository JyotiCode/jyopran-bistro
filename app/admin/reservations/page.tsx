"use client";

import ReservationTable from "@/components/admin/ReservationTable";
import { useEffect, useState } from "react";

interface Booking {
  id: number;
  name: string;
  phone: string;
  persons: string;
  date: string;
  time: string;
  message: string;
  status: string;
}

export default function Page() {

  const [bookings, setBookings] = useState<Booking[]>([]);

  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");


  useEffect(() => {
    async function getBookings() {
      const response = await fetch("/api/bookings");
      const data = await response.json();

      setBookings(data);
      // console.log("Bookings:", data);
    }

    getBookings();
  }, []);


  const filteredBookings = bookings.filter((booking) => {

    const matchesSearch =
      booking.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.phone.includes(search);

    const matchesDate =
      selectedDate === "" || booking.date === selectedDate;

    const matchesStatus =
      statusFilter === "All" || booking.status === statusFilter;


    return matchesSearch && matchesDate && matchesStatus;
  });


  return (
    <>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center">
          Reservations
        </h1>

        <p className="mt-4 text-center">
          Reservation list will appear here
        </p>
      </div>


      <ReservationTable 
        bookings={filteredBookings}
        search={search}
        setSearch={setSearch}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        setBookings={setBookings}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

    </>
  );
}