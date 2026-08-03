import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const date = searchParams.get("date");
  const time = searchParams.get("time");

  const filePath = path.join(process.cwd(), "public", "data", "bookings.json");

  const file = await fs.readFile(filePath, "utf-8");

  const bookings = JSON.parse(file);

  const bookedTables = bookings.filter(
    (item: any) => item.date === date && item.time === time,
  );

  const availableTables = 50 - bookedTables.length;

  return NextResponse.json({
    availableTables,
  });
}
