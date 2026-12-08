import type { ActiveSession } from "@/types";

export function sessionStorageKey(userId: string) {
  return `blackout:session:${userId}`;
}

export function loadSessionCache(userId: string): ActiveSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(sessionStorageKey(userId));
    if (!raw) return null;
    return JSON.parse(raw) as ActiveSession;
  } catch (error) {
    console.error("Falha ao ler a sessão local do BLACKOUT.", error);
    return null;
  }
}

export function saveSessionCache(userId: string, session: ActiveSession | null) {
  if (typeof window === "undefined") return;
  const key = sessionStorageKey(userId);
  try {
    if (!session) {
      window.localStorage.removeItem(key);
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(session));
  } catch (error) {
    console.error("Falha ao salvar a sessão local do BLACKOUT.", error);
    throw error;
  }
}

export function clearDeviceCaches() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("blackout:data:v1");
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key?.startsWith("blackout:session:")) keys.push(key);
  }
  keys.forEach((key) => window.localStorage.removeItem(key));
}
