import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getPublicSupabaseConfig } from "@/lib/supabase/env";
import type { Database } from "@/lib/supabase/database.types";

function isPublicPath(pathname: string) {
  return (
    pathname === "/login" ||
    pathname.startsWith("/auth/") ||
    pathname === "/sw.js" ||
    pathname === "/manifest.webmanifest"
  );
}

function applyAuthCookies(from: NextResponse, to: NextResponse) {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie.name, cookie.value);
  });
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = from.headers.get(header);
    if (value) to.headers.set(header, value);
  }
  return to;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const { url, anonKey } = getPublicSupabaseConfig();
  const pathname = request.nextUrl.pathname;

  if (!url || !anonKey) {
    if (isPublicPath(pathname)) return supabaseResponse;
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.searchParams.set("error", "config");
    return NextResponse.redirect(login);
  }

  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([key, value]) => {
          supabaseResponse.headers.set(key, value);
        });
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub as string | undefined;

  if (!userId) {
    if (isPublicPath(pathname)) return supabaseResponse;
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.search = "";
    return applyAuthCookies(supabaseResponse, NextResponse.redirect(login));
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", userId)
    .maybeSingle();

  if (!profile) {
    if (pathname.startsWith("/auth/")) return supabaseResponse;
    const signout = request.nextUrl.clone();
    signout.pathname = "/auth/signout";
    signout.search = "error=unauthorized";
    return applyAuthCookies(supabaseResponse, NextResponse.redirect(signout));
  }

  if (pathname === "/login") {
    const home = request.nextUrl.clone();
    home.pathname = "/";
    home.search = "";
    return applyAuthCookies(supabaseResponse, NextResponse.redirect(home));
  }

  return supabaseResponse;
}
