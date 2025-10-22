import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROUTE_AUTH = ["/sign-in"];
const ROUTE_PROTECTED = ["/"];

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const token = req.cookies.get("token")?.value; // Mengambil token dari cookies

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", pathname);

  // Redirect berdasarkan role
  if (!token && ROUTE_PROTECTED.includes(pathname)) {
    // return NextResponse.redirect(new URL("/sign-in", req.url));
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (token && ROUTE_AUTH.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  //   // only for profilix
  //   if (token && pathname === "/") {
  //     return NextResponse.redirect(new URL("/main-banner", req.url));
  //   }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next|fonts|examples|svg|[\\w-]+\\.\\w+).*)"],
};
