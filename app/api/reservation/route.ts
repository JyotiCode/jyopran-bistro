import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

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

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    // Allow bookings only from today to the next 14 days
    const bookingDate = new Date(formData.date);
    bookingDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 14);

    if (bookingDate < today || bookingDate > maxDate) {
      return NextResponse.json(
        {
          success: false,
          message: "Reservations can only be made within the next 14 days.",
        },
        { status: 400 },
      );
    }

    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "bookings.json",
    );
    // Read existing bookings
    let bookings: Booking[] = [];

    try {
      const file = await fs.readFile(filePath, "utf-8");

      bookings = JSON.parse(file);

      const bookedTables = bookings.filter(
        (item: any) =>
          item.date === formData.date && item.time === formData.time,
      );
      console.log(bookedTables.length);

      if (bookedTables.length >= 50) {
        return NextResponse.json(
          {
            success: false,
            message: "Sorry! All tables are booked for this time slot.",
          },
          { status: 400 },
        );
      }
    } catch {
      bookings = [];
    }

    const newBooking = {
      id:
        bookings.length > 0
          ? Math.max(...bookings.map((b) => b.id || 0)) + 1
          : 1,

      ...formData,

      status: "Pending",
    };

    // Add new booking
    bookings.push(newBooking);

    // Save back to file
    await fs.writeFile(filePath, JSON.stringify(bookings, null, 2));

    return NextResponse.json({
      success: true,
      message:
        "Reservation request submitted successfully. Please wait for confirmation from the restaurant.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
