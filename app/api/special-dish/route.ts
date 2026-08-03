import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "public",
  "data",
  "specialDish.json"
);

export async function GET() {
  try {
    const file = await fs.readFile(filePath, "utf-8");

    const dish = JSON.parse(file);

    return NextResponse.json(dish);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to load special dish" },
      { status: 500 }
    );
  }
}
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    // Read existing dish
    const oldDish = JSON.parse(
      await fs.readFile(filePath, "utf-8")
    );
    // Delete old image if a new one is uploaded
    if (
      oldDish.image &&
      oldDish.image !== body.image &&
      oldDish.image.startsWith("/uploads/")
    ) {
      const oldImagePath = path.join(
        process.cwd(),
        "public",
        oldDish.image
      );
       try {
        await fs.unlink(oldImagePath);
      } catch {
        console.log("Old image not found.");
      }
    }

     // Save updated dish
    await fs.writeFile(
      filePath,
      JSON.stringify(body, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Special Dish Updated Successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update special dish",
      },
      { status: 500 }
    );
  }
}