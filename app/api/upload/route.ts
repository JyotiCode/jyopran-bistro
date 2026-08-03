import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({
        success: false,
        message: "No image found",
      });
    }


    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);


    const fileName = `${Date.now()}-${file.name}`;


    const uploadPath = path.join(
      process.cwd(),
      "public/uploads",
      fileName
    );


    await fs.writeFile(uploadPath, buffer);


    return NextResponse.json({
      success: true,
      imagePath: `/uploads/${fileName}`,
    });


  } catch (error) {

    return NextResponse.json(
      {
        success:false,
        message:"Upload failed"
      },
      {
        status:500
      }
    );

  }
}