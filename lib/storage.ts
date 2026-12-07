import type { BlackoutData, Profile } from "@/types";

export const STORAGE_KEY = "blackout:data:v1";

export const defaultProfile: Profile = {
  displayName: "",
  goal: "",
  weightKg: null,
  heightCm: null,
  defaultRestSeconds: 90,
  autoStartRest: true,
  restSound: true,
  reduceMotion: false,
};

export const emptyData: BlackoutData = {
  workouts: [],
  history: [],
  session: null,
  profile: defaultProfile,
  metrics: [],
  seedVersion: 0,
};

export function loadData(): BlackoutData {
  if (typeof window === "undefined") return emptyData;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyData;
    const parsed = JSON.parse(raw) as Partial<BlackoutData>;
    return {
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      session: parsed.session ?? null,
      profile: { ...defaultProfile, ...parsed.profile },
      metrics: Array.isArray(parsed.metrics) ? parsed.metrics : [],
      seedVersion: typeof parsed.seedVersion === "number" ? parsed.seedVersion : 0,
    };
  } catch (error) {
    console.error("Falha ao ler dados locais do BLACKOUT.", error);
    return emptyData;
  }
}

export function saveData(data: BlackoutData) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        workouts: data.workouts,
        history: data.history,
        session: data.session,
        profile: data.profile,
        metrics: data.metrics,
        seedVersion: data.seedVersion ?? 0,
      }),
    );
  } catch (error) {
    console.error("Falha ao salvar dados locais do BLACKOUT.", error);
    throw error;
  }
}

export function exportData(data: BlackoutData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `blackout-backup-${stamp}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function importDataFile(file: File): Promise<BlackoutData> {
  const text = await file.text();
  const parsed = JSON.parse(text) as Partial<BlackoutData>;
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Arquivo inválido.");
  }
  return {
    workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
    history: Array.isArray(parsed.history) ? parsed.history : [],
    session: parsed.session ?? null,
    profile: { ...defaultProfile, ...parsed.profile },
    metrics: Array.isArray(parsed.metrics) ? parsed.metrics : [],
    seedVersion: typeof parsed.seedVersion === "number" ? parsed.seedVersion : 0,
  };
}
