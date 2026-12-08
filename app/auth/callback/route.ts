import { asClaim, loginErrorFromClaim } from "@/lib/auth/claim";
import { createServerSupabase } from "@/lib/supabase/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const OTP_TYPES = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const typeParam = searchParams.get("type");
  const next = searchParams.get("next") ?? "/";
  const login = new URL("/login", origin);

  try {
    const supabase = await createServerSupabase();

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        login.searchParams.set("error", "oauth");
        return NextResponse.redirect(login);
      }
    } else if (tokenHash && typeParam && OTP_TYPES.has(typeParam as EmailOtpType)) {
      const { error } = await supabase.auth.verifyOtp({
        type: typeParam as EmailOtpType,
        token_hash: tokenHash,
      });
      if (error) {
        login.searchParams.set("error", "confirm");
        return NextResponse.redirect(login);
      }
    } else {
      login.searchParams.set("error", "oauth");
      return NextResponse.redirect(login);
    }

    const claimed = asClaim((await supabase.rpc("claim_profile")).data);
    if (!claimed.ok) {
      await supabase.auth.signOut();
      login.searchParams.set("error", loginErrorFromClaim(claimed.reason));
      return NextResponse.redirect(login);
    }

    const destination = new URL(next, origin);
    if (destination.origin !== origin) {
      return NextResponse.redirect(new URL("/", origin));
    }
    return NextResponse.redirect(destination);
  } catch {
    login.searchParams.set("error", "oauth");
    return NextResponse.redirect(login);
  }
}
