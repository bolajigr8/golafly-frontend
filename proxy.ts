import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { Routes } from "@/routes";

const AUTHENTICATED_PREFIXES = Routes.AuthenticatedRoutes;
const UNAUTHENTICATED_ONLY = [Routes.signIn, Routes.signUp];

function isPrefixMatch(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token =
    request.cookies.get("quick-rooms:token")?.value ||
    request.cookies.get("quick-rooms%3Atoken")?.value;
  const isAuthenticated = !!token;

  const needsAuth = isPrefixMatch(pathname, AUTHENTICATED_PREFIXES);
  const isAuthPage = UNAUTHENTICATED_ONLY.includes(pathname);

  if (!isAuthenticated && needsAuth) {
    const signInUrl = new URL(Routes.signIn, request.url);
    signInUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (isAuthenticated && isAuthPage) {
    return NextResponse.redirect(new URL(Routes.dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
