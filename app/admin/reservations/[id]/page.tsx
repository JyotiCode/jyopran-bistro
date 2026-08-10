"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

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

export default function ReservationDetails() {
  const { id } = useParams();

  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const getBooking = async () => {
      const res = await fetch("/api/bookings");
      const data = await res.json();

      const selected = data.find((item: Booking) => item.id === Number(id));

      setBooking(selected);
    };

    getBooking();
  }, [id]);

  if (!booking) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg">Loading reservation...</p>
      </div>
    );
  }

  return (
    <>
      <Link href="/admin/reservations" className="text-blue-600">
        Back to Reservations
      </Link>

      <div className="max-w-5xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Reservation Details
        </h1>

        <div className="bg-slate-200 rounded-2xl shadow-md p-8">
          <p>
            <strong>Name:</strong> {booking.name}
          </p>
          <p>
            <strong>Phone:</strong> {booking.phone}
          </p>
          <p>
            <strong>Guests:</strong> {booking.persons}
          </p>
          <p>
            <strong>Date:</strong> {booking.date}
          </p>
          <p>
            <strong>Time:</strong> {booking.time}
          </p>
          <p>
            <strong>Status:</strong> {booking.status}
          </p>
          <p>
            <strong>Message:</strong> {booking.message || "No special request"}
          </p>
        </div>
      </div>
    </>
  );
}
