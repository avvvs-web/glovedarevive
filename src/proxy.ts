import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic gate for /admin: bounces visitors without a session cookie to the
 * login page before any admin code runs. This is a convenience only. The real
 * check (signature, expiry, admin still exists) is requireAdmin() in every
 * admin page and server action.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (!request.cookies.has("gr_admin") && !request.cookies.has("__Host-gr_admin")) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
