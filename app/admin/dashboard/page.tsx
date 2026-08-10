"use client";
import DashboardCards from "@/components/admin/DashboardCards";
import { useEffect, useState } from "react";
import BookingChart from "@/components/admin/BookingChart";
import RecentReservations from "@/components/admin/RecentReservations";
import ReservationTable from "@/components/admin/ReservationTable";
import QuickActions from "@/components/admin/QuickActions";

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

export default function DashboardPage() {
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
  // console.log(bookings);

  const totalTables = 50;

  //today booking
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Date after 14 days
  const twoWeeksLater = new Date();
  twoWeeksLater.setDate(today.getDate() + 14);

  const activeBookings = bookings.filter((booking) => {
    const bookingDate = new Date(booking.date);
    bookingDate.setHours(0, 0, 0, 0);

    return bookingDate >= today && bookingDate <= twoWeeksLater;
  });
  const totalBookings = activeBookings.length;

  // Convert today to YYYY-MM-DD string
  const todayString = today.toISOString().split("T")[0];

  // Today's bookings
  const todayBookings = activeBookings.filter(
    (booking) => booking.date === todayString,
  ).length;

  const todayActiveBookings = activeBookings.filter(
    (booking) => booking.date === todayString && booking.status === "Approved",
  ).length;

  const availableTables = totalTables - todayActiveBookings;

  //filter booking
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.phone.includes(search);

    const matchesDate = selectedDate === "" || booking.date === selectedDate;

    return matchesSearch && matchesDate;
  });

  const sortedBookings = [...filteredBookings].sort((a, b) => b.id - a.id);

  const pendingBookings = activeBookings.filter(
    (booking) => booking.date === todayString && booking.status === "Pending",
  ).length;

  const approvedBookings = activeBookings.filter(
    (booking) => booking.date === todayString && booking.status === "Approved",
  ).length;

  const cancelledBookings = activeBookings.filter(
    (booking) => booking.date === todayString && booking.status === "Cancelled",
  ).length;

  return (
    <section className="space-y-8 m-3  ">
      {/* min-h-screen bg-[#111] p-10 mt-12 */}
      {/* Page Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800   text-center ">
          Welcome back, Jyoti
        </h1>

        <p className="text-gray-500 mt-1 ">
          Manage reservations, tables and restaurant activities.
        </p>
      </div>

      {/* <div className="mt-6 lg:mt-0 lg:ml-auto gap-5"> */}
      <div className="flex flex-col lg:flex-row justify-between items-center  p-3">
        {/* Left */}
        <div className="text-left">
          {/* Date */}
          <div className="bg-slate-200 rounded-2xl px-6 py-4 text-center min-w-[140px]">
            <p className="text-xs uppercase text-slate-500">Today</p>

            <h2 className="text-2xl font-bold text-slate-800">
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </h2>
            <p className="text-sm text-slate-500">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
              })}
            </p>
          </div>
        </div>

        <div className="mt-6 lg:mt-0 flex gap-5 lg:ml-auto">
          {/* Time */}
          <div className="bg-amber-500 rounded-2xl px-6 py-4 text-center min-w-[140px]">
            <p className="text-xs uppercase text-white/80">Current Time</p>
            <h2 className="text-2xl font-bold text-white">
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </h2>
            <p className="text-sm text-white/80">Restaurant Open</p>
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <DashboardCards
        totalBookings={totalBookings}
        totalTables={totalTables}
        availableTables={availableTables}
        todayBookings={todayBookings}
        pendingBookings={pendingBookings}
        approvedBookings={approvedBookings}
        cancelledBookings={cancelledBookings}
      />

      <QuickActions />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <BookingChart
            pending={pendingBookings}
            approved={approvedBookings}
            cancelled={cancelledBookings}
          />
        </div>

        <RecentReservations bookings={activeBookings} />
      </div>

      <ReservationTable
        bookings={sortedBookings}
        search={search}
        setSearch={setSearch}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        setBookings={setBookings}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />
    </section>
  );
}
