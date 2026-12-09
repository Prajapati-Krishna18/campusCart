import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

const PROTECTED_PATHS = ["/sell", "/dashboard", "/favorites", "/enquiries"];
const SELLER_ONLY_PATHS = ["/sell", "/dashboard"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PATHS.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const user = token ? verifySessionToken(token) : null;

  if (!user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isSellerOnly = SELLER_ONLY_PATHS.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isSellerOnly && user.role !== "seller") {
    return NextResponse.redirect(new URL("/products", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/sell/:path*",
    "/dashboard/:path*",
    "/favorites/:path*",
    "/enquiries/:path*",
  ],
};
