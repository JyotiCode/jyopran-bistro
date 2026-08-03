import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const authCookie = request.cookies.get("admin-auth");

  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  // If not logged in and trying to access admin pages
  if (!authCookie && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // If already logged in and trying to visit login page
  if (authCookie && isLoginPage) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};