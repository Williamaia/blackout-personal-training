export const WILLIAM_EMAIL = "williamaiadias@gmail.com";
export const LORENA_EMAIL = "loranamarcondes0710@gmail.com";
export const LOCAL_MIGRATION_SOURCE = "localstorage-v1";

export function normalizeEmail(email: string | null | undefined) {
  return (email ?? "").trim().toLowerCase();
}

export function isWilliamEmail(email: string | null | undefined) {
  return normalizeEmail(email) === WILLIAM_EMAIL;
}
