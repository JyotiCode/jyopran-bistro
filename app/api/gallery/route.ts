import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "public",
  "data",
  "gallery.json"
);

export async function GET() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    const gallery = JSON.parse(data);

    return NextResponse.json(gallery);
  } catch (error) {
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Read existing gallery data
    const data = await fs.readFile(filePath, "utf-8");
    const gallery = JSON.parse(data);

    // Create new gallery item
    const newGallery = {
      id: Date.now(),
      title: body.title,
      image: body.image,
    };

    // Add new item
    gallery.push(newGallery);

    // Save updated gallery
    await fs.writeFile(filePath, JSON.stringify(gallery, null, 2));

    return NextResponse.json({
      success: true,
      message: "Gallery image added successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const data = await fs.readFile(filePath, "utf-8");
    const gallery = JSON.parse(data);

    const index = gallery.findIndex(
      (item: any) => item.id === body.id
    );

    if (index === -1) {
      return NextResponse.json(
        { message: "Image not found" },
        { status: 404 }
      );
    }

    gallery[index] = {
      ...gallery[index],
      title: body.title,
      image: body.image,
    };

    await fs.writeFile(
      filePath,
      JSON.stringify(gallery, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Gallery updated successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    const data = await fs.readFile(filePath, "utf-8");
    const gallery = JSON.parse(data);

    const updatedGallery = gallery.filter(
      (item: any) => item.id !== id
    );

    await fs.writeFile(
      filePath,
      JSON.stringify(updatedGallery, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}