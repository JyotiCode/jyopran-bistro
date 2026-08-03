import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const {  email, password } = await request.json();

    // Path to admin.json
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "admin.json"
    );

      // Read admin.json
    const fileData = await fs.readFile(filePath, "utf-8");
    const admin = JSON.parse(fileData);

  

     // Check credentials
   const isPasswordValid = await bcrypt.compare(
  password,
  admin.password
);

if (
  email === admin.adminEmail &&
  isPasswordValid
){
      const response = NextResponse.json({
        success: true,
        message: "Login successful",
      });
       // Set authentication cookie
       const sessionData = JSON.stringify({
  email: admin.adminEmail,
  role: admin.adminRole,
});
      response.cookies.set("admin-auth",  sessionData,  {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day
      });
       return response;
    }

     return NextResponse.json(
      {
        success: false,
        message: "Invalid username or password",
      },
      { status: 401 }
    );
  } catch (error) {
    console.error("Login Error:", error);

     return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}
