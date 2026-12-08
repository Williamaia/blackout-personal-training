import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/lib/supabase/database.types";
import { defaultProfile, emptyData } from "@/lib/storage";
import type {
  AuthUser,
  BlackoutData,
  BodyMetric,
  HistoryEntry,
  Profile,
  Workout,
  WorkoutExercise,
} from "@/types";

type Client = SupabaseClient<Database>;
type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type WorkoutRow = Database["public"]["Tables"]["workouts"]["Row"];
type ExerciseRow = Database["public"]["Tables"]["workout_exercises"]["Row"];
type HistoryRow = Database["public"]["Tables"]["history_entries"]["Row"];
type MetricRow = Database["public"]["Tables"]["body_metrics"]["Row"];

function asNumber(value: unknown, fallback = 0) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function asNumberOrNull(value: unknown) {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function preferenceRecord(value: Json | null): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

export function profileFromRow(row: ProfileRow): Profile {
  const prefs = preferenceRecord(row.preferences);
  return {
    displayName: row.full_name || defaultProfile.displayName,
    goal: typeof prefs.goal === "string" ? prefs.goal : defaultProfile.goal,
    weightKg: asNumberOrNull(prefs.weightKg),
    heightCm: asNumberOrNull(prefs.heightCm),
    defaultRestSeconds:
      typeof prefs.defaultRestSeconds === "number"
        ? prefs.defaultRestSeconds
        : defaultProfile.defaultRestSeconds,
    autoStartRest: prefs.autoStartRest !== false,
    restSound: prefs.restSound !== false,
    reduceMotion: Boolean(prefs.reduceMotion),
  };
}

export function preferencesFromProfile(profile: Profile): Json {
  return {
    goal: profile.goal,
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    defaultRestSeconds: profile.defaultRestSeconds,
    autoStartRest: profile.autoStartRest,
    restSound: profile.restSound,
    reduceMotion: profile.reduceMotion,
  };
}

export function authUserFrom(row: ProfileRow): AuthUser {
  return {
    id: row.id,
    email: row.email,
    avatarUrl: row.avatar_url,
    provider: row.auth_provider,
  };
}

function exerciseFromRow(row: ExerciseRow): WorkoutExercise {
  return {
    id: row.id,
    catalogId: row.catalog_id,
    name: row.name,
    muscleGroup: row.muscle_group,
    gifPath: row.gif_path,
    sets: asNumber(row.sets),
    reps: row.reps,
    restSeconds: asNumber(row.rest_seconds, 90),
    weightKg: asNumber(row.weight_kg),
    notes: row.notes,
  };
}

function workoutFromRow(row: WorkoutRow, exercises: ExerciseRow[]): Workout {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    muscleGroups: row.muscle_groups ?? [],
    weekdays: row.weekdays ?? [],
    exercises: exercises
      .filter((item) => item.workout_id === row.id)
      .sort((a, b) => a.position - b.position)
      .map(exerciseFromRow),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function historyFromRow(row: HistoryRow): HistoryEntry {
  const payload = row.payload;
  const parsed =
    payload && typeof payload === "object" && !Array.isArray(payload)
      ? (payload as unknown as HistoryEntry)
      : null;
  if (parsed && Array.isArray(parsed.exercises)) {
    return {
      ...parsed,
      id: row.id,
      workoutId: row.workout_id ?? parsed.workoutId,
      workoutName: row.workout_name,
      startedAt: row.started_at,
      finishedAt: row.finished_at,
      durationMs: asNumber(row.duration_ms),
      totalVolume: asNumber(row.total_volume),
      totalSets: asNumber(row.total_sets),
      completedSets: asNumber(row.completed_sets),
    };
  }
  return {
    id: row.id,
    workoutId: row.workout_id ?? "",
    workoutName: row.workout_name,
    startedAt: row.started_at,
    finishedAt: row.finished_at,
    durationMs: asNumber(row.duration_ms),
    exercises: [],
    totalVolume: asNumber(row.total_volume),
    totalSets: asNumber(row.total_sets),
    completedSets: asNumber(row.completed_sets),
  };
}

function metricFromRow(row: MetricRow): BodyMetric {
  return {
    id: row.id,
    date: row.date,
    weightKg: asNumberOrNull(row.weight_kg) ?? undefined,
    chestCm: asNumberOrNull(row.chest_cm) ?? undefined,
    waistCm: asNumberOrNull(row.waist_cm) ?? undefined,
    hipsCm: asNumberOrNull(row.hips_cm) ?? undefined,
    armCm: asNumberOrNull(row.arm_cm) ?? undefined,
    thighCm: asNumberOrNull(row.thigh_cm) ?? undefined,
    notes: row.notes ?? undefined,
  };
}

export async function fetchCloudData(supabase: Client): Promise<{
  data: Omit<BlackoutData, "session">;
  user: AuthUser | null;
}> {
  const [workoutsRes, exercisesRes, historyRes, metricsRes, profileRes] = await Promise.all([
    supabase.from("workouts").select("*").order("created_at", { ascending: true }),
    supabase.from("workout_exercises").select("*").order("position", { ascending: true }),
    supabase.from("history_entries").select("*").order("finished_at", { ascending: false }),
    supabase.from("body_metrics").select("*").order("date", { ascending: false }),
    supabase.from("profiles").select("*").maybeSingle(),
  ]);

  const firstError =
    workoutsRes.error ||
    exercisesRes.error ||
    historyRes.error ||
    metricsRes.error ||
    profileRes.error;
  if (firstError) throw firstError;

  const profileRow = profileRes.data;
  if (!profileRow) {
    return { data: { ...emptyData }, user: null };
  }

  return {
    user: authUserFrom(profileRow),
    data: {
      workouts: (workoutsRes.data ?? []).map((row) => workoutFromRow(row, exercisesRes.data ?? [])),
      history: (historyRes.data ?? []).map(historyFromRow),
      profile: profileFromRow(profileRow),
      metrics: (metricsRes.data ?? []).map(metricFromRow),
      seedVersion: 0,
    },
  };
}

export async function upsertWorkout(supabase: Client, userId: string, workout: Workout) {
  const { error: workoutError } = await supabase.from("workouts").upsert({
    id: workout.id,
    user_id: userId,
    name: workout.name,
    description: workout.description,
    muscle_groups: workout.muscleGroups,
    weekdays: workout.weekdays,
    created_at: workout.createdAt,
    updated_at: workout.updatedAt,
  });
  if (workoutError) throw workoutError;

  const { error: deleteError } = await supabase
    .from("workout_exercises")
    .delete()
    .eq("workout_id", workout.id)
    .eq("user_id", userId);
  if (deleteError) throw deleteError;

  if (workout.exercises.length === 0) return;

  const { error: insertError } = await supabase.from("workout_exercises").insert(
    workout.exercises.map((exercise, position) => ({
      id: exercise.id,
      workout_id: workout.id,
      user_id: userId,
      position,
      catalog_id: exercise.catalogId,
      name: exercise.name,
      muscle_group: exercise.muscleGroup,
      gif_path: exercise.gifPath,
      sets: exercise.sets,
      reps: exercise.reps,
      rest_seconds: exercise.restSeconds,
      weight_kg: exercise.weightKg,
      notes: exercise.notes,
    })),
  );
  if (insertError) throw insertError;
}

export async function deleteWorkoutRow(supabase: Client, userId: string, id: string) {
  const { error } = await supabase.from("workouts").delete().eq("id", id).eq("user_id", userId);
  if (error) throw error;
}

export async function insertHistory(supabase: Client, userId: string, entry: HistoryEntry) {
  const { error } = await supabase.from("history_entries").insert({
    id: entry.id,
    user_id: userId,
    workout_id: entry.workoutId || null,
    workout_name: entry.workoutName,
    started_at: entry.startedAt,
    finished_at: entry.finishedAt,
    duration_ms: entry.durationMs,
    total_volume: entry.totalVolume,
    total_sets: entry.totalSets,
    completed_sets: entry.completedSets,
    payload: entry as unknown as Json,
  });
  if (error) throw error;
}

export async function deleteHistoryRow(supabase: Client, userId: string, id: string) {
  const { error } = await supabase.from("history_entries").delete().eq("id", id).eq("user_id", userId);
  if (error) throw error;
}

export async function upsertMetric(supabase: Client, userId: string, metric: BodyMetric) {
  const { error } = await supabase.from("body_metrics").upsert({
    id: metric.id,
    user_id: userId,
    date: metric.date.slice(0, 10),
    weight_kg: metric.weightKg ?? null,
    chest_cm: metric.chestCm ?? null,
    waist_cm: metric.waistCm ?? null,
    hips_cm: metric.hipsCm ?? null,
    arm_cm: metric.armCm ?? null,
    thigh_cm: metric.thighCm ?? null,
    notes: metric.notes ?? null,
  });
  if (error) throw error;
}

export async function deleteMetricRow(supabase: Client, userId: string, id: string) {
  const { error } = await supabase.from("body_metrics").delete().eq("id", id).eq("user_id", userId);
  if (error) throw error;
}

export async function saveProfileRow(supabase: Client, userId: string, profile: Profile) {
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: profile.displayName,
      preferences: preferencesFromProfile(profile),
    })
    .eq("id", userId);
  if (error) throw error;
}

export async function replaceAllUserData(supabase: Client, userId: string, payload: BlackoutData) {
  await deleteAllUserData(supabase, userId);
  for (const workout of payload.workouts) {
    await upsertWorkout(supabase, userId, workout);
  }
  for (const entry of payload.history) {
    await insertHistory(supabase, userId, entry);
  }
  for (const metric of payload.metrics) {
    await upsertMetric(supabase, userId, metric);
  }
  await saveProfileRow(supabase, userId, payload.profile);
}

export async function deleteAllUserData(supabase: Client, userId: string) {
  const history = await supabase.from("history_entries").delete().eq("user_id", userId);
  if (history.error) throw history.error;
  const metrics = await supabase.from("body_metrics").delete().eq("user_id", userId);
  if (metrics.error) throw metrics.error;
  const exercises = await supabase.from("workout_exercises").delete().eq("user_id", userId);
  if (exercises.error) throw exercises.error;
  const workouts = await supabase.from("workouts").delete().eq("user_id", userId);
  if (workouts.error) throw workouts.error;
}
