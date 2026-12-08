import type { SupabaseClient } from "@supabase/supabase-js";
import { isWilliamEmail, LOCAL_MIGRATION_SOURCE } from "@/lib/auth/emails";
import { ensureUuid } from "@/lib/auth/uuid";
import type { Database, Json } from "@/lib/supabase/database.types";
import { loadData } from "@/lib/storage";
import type { BlackoutData, HistoryEntry, Workout } from "@/types";

type Client = SupabaseClient<Database>;

function remapSnapshot(data: BlackoutData): BlackoutData {
  const map = new Map<string, string>();
  const workouts: Workout[] = data.workouts.map((workout) => ({
    ...workout,
    id: ensureUuid(workout.id, map),
    exercises: workout.exercises.map((exercise) => ({
      ...exercise,
      id: ensureUuid(exercise.id, map),
    })),
  }));
  const history: HistoryEntry[] = data.history.map((entry) => ({
    ...entry,
    id: ensureUuid(entry.id, map),
    workoutId: entry.workoutId ? ensureUuid(entry.workoutId, map) : entry.workoutId,
    exercises: entry.exercises.map((exercise) => ({
      ...exercise,
      id: ensureUuid(exercise.id, map),
      sets: exercise.sets.map((set) => ({
        ...set,
        id: ensureUuid(set.id, map),
      })),
    })),
  }));
  return {
    ...data,
    workouts,
    history,
    metrics: data.metrics.map((metric) => ({
      ...metric,
      id: ensureUuid(metric.id, map),
    })),
  };
}

export async function migrateWilliamSnapshot(supabase: Client, email: string | null | undefined) {
  if (!isWilliamEmail(email)) return;

  const { data: existing, error: existingError } = await supabase
    .from("data_migrations")
    .select("status")
    .eq("source", LOCAL_MIGRATION_SOURCE)
    .maybeSingle();
  if (existingError) throw existingError;
  if (existing?.status === "done" || existing?.status === "skipped_empty") return;

  const snapshot = remapSnapshot(loadData());
  const { error } = await supabase.rpc("migrate_local_snapshot", {
    payload: snapshot as unknown as Json,
  });
  if (error) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("data_migrations").upsert(
        {
          user_id: user.id,
          source: LOCAL_MIGRATION_SOURCE,
          status: "failed",
          stats: { error: error.message },
        },
        { onConflict: "user_id,source" },
      );
    }
    throw error;
  }
}
