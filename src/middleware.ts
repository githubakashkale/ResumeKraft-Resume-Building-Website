import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Skip middleware for public routes (landing page, auth, API)
  // Also skip for the root landing page
  if (request.nextUrl.pathname === "/") {
    return NextResponse.next();
  }

  // Skip for auth and login routes  
  if (
    request.nextUrl.pathname.startsWith("/login") ||
    request.nextUrl.pathname.startsWith("/signup") ||
    request.nextUrl.pathname.startsWith("/auth")
  ) {
    return NextResponse.next();
  }

  // For dashboard routes, try to update session but don't crash if Supabase isn't configured
  try {
    return await updateSession(request);
  } catch {
    // If Supabase isn't configured, allow the request through
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
