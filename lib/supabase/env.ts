export function getPublicSupabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    anonKey:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
      "",
  };
}

export function isOauthEnabled() {
  const value = (process.env.NEXT_PUBLIC_AUTH_OAUTH ?? "").trim().toLowerCase();
  return value === "true" || value === "1";
}
