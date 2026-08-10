import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    //locate json
    const { id, status } = await request.json();

    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "bookings.json",
    );

    //read booking
    const file = await fs.readFile(filePath, "utf-8");

    const bookings = JSON.parse(file);

    //find booking
    const booking = bookings.find((item: any) => item.id === id);

    //Check if booking exists
    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking not found",
        },
        { status: 404 },
      );
    }
    //update status
    booking.status = status;

    //save back to json
    await fs.writeFile(filePath, JSON.stringify(bookings, null, 2));
    //success
    return NextResponse.json({
      success: true,
      message: "Booking status updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
