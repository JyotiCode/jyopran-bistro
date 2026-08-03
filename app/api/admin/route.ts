import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "public", "data", "admin.json");

export async function GET() {
  try {
    const data = await fs.readFile(filePath, "utf-8");

    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to load admin profile." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    await fs.writeFile(
      filePath,
      JSON.stringify(body, null, 2),
      "utf-8"
    );

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update profile.",
      },
      { status: 500 }
    );
  }
}