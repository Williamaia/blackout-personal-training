export function asClaim(value: unknown) {
  if (value && typeof value === "object" && "ok" in value) {
    const record = value as { ok?: boolean; reason?: string };
    return { ok: Boolean(record.ok), reason: record.reason ?? "invalid_claim" };
  }
  return { ok: false, reason: "invalid_claim" };
}

export function loginErrorFromClaim(reason: string) {
  if (reason === "email_not_verified") return "confirm";
  if (reason === "not_allowlisted" || reason === "missing_email") return "unauthorized";
  return "oauth";
}
