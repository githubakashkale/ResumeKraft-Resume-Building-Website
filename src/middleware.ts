import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

// Builder routes that should be accessible without authentication
const PUBLIC_BUILDER_PATHS = [
  "/dashboard/resumes/new",
  "/dashboard/resumes/create",
  "/dashboard/resumes/upload",
  "/dashboard/tailor",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for public routes (landing page, auth, API)
  if (pathname === "/") {
    return NextResponse.next();
  }

  // Skip for auth and login routes  
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/auth")
  ) {
    return NextResponse.next();
  }

  // Skip for public builder routes — guests can build without logging in
  if (PUBLIC_BUILDER_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // For all other dashboard routes, try to update session but don't crash if Supabase isn't configured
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
