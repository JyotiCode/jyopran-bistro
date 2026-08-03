import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "bookings.json"
    );

    //get booking
export async function GET() {
  try {

    const file = await fs.readFile(filePath, "utf-8");
    const bookings = JSON.parse(file);

    return NextResponse.json(bookings);
  } catch {
    return NextResponse.json([]);
  }
}
//send booking
export async function POST(request: Request) {
  try {
    const formData = await request.json();

    let bookings = [];

    try {
      const file = await fs.readFile(filePath, "utf-8");
      bookings = JSON.parse(file);
    } catch {
      bookings = [];
    }

    // Check table availability (50 tables per slot)
    const bookedTables = bookings.filter(
      (booking: any) =>
        booking.date === formData.date &&
        booking.time === formData.time
    );

    if (bookedTables.length >= 50) {
      return NextResponse.json(
        {
          success: false,
          message: "Sorry! All tables are booked for this time slot.",
        },
        { status: 400 }
      );
    }

    const newBooking = {
      id:
        bookings.length > 0
          ? Math.max(...bookings.map((b: any) => b.id || 0)) + 1
          : 1,

      ...formData,

      status: "Pending",
    };

    bookings.push(newBooking);

    await fs.writeFile(
      filePath,
      JSON.stringify(bookings, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Reservation saved successfully!",
    });
  } catch (error) {
    console.error("POST Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
// DELETE BOOKING
export async function DELETE(req: Request) {

  try {

    const { id } = await req.json();


    const file = await fs.readFile(
      filePath,
      "utf-8"
    );
     let bookings = JSON.parse(file);


    const updatedBookings = bookings.filter(
      (booking:any) => booking.id !== id
    );


    await fs.writeFile(
      filePath,
      JSON.stringify(updatedBookings, null, 2)
    );
    return NextResponse.json({
      success:true,
      message:"Booking deleted successfully"
    });


  } catch(error) {

    return NextResponse.json(
      {
        success:false,
         message:"Delete failed"
      },
      {
        status:500
      }
    );

  }
}
