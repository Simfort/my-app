import { NextRequest, NextResponse } from "next/server";
import { check_NEXT_PUBLIC_API_URL } from "./lib/utils";

export function proxy(request: NextRequest) {
  const sessionToken = request.cookies.get("sessionToken");
  console.log(sessionToken);
  const pathname = request.nextUrl.pathname;
  if (pathname.startsWith("/signup") || pathname.startsWith("/login")) {
    if (sessionToken) {
      return NextResponse.redirect(new URL("/", request.nextUrl.origin));
    }
  } else {
    if (!sessionToken) {
      return NextResponse.redirect(new URL("/signup", request.nextUrl.origin));
    }
  }

  return NextResponse.next({
    headers: {
      "Access-Control-Allow-Origin": check_NEXT_PUBLIC_API_URL(),
    },
  });
}
