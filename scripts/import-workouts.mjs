/**
 * Admin-only: insert workouts for one allowlisted user.
 * Requires SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
 *
 *   node scripts/import-workouts.mjs --email someone@gmail.com --file ./backup.json
 */
import { createClient } from "@supabase/supabase-js";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

function arg(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return null;
  return process.argv[index + 1] ?? null;
}

const email = (arg("email") ?? "").trim().toLowerCase();
const file = arg("file");
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email || !file) {
  console.error("Uso: node scripts/import-workouts.mjs --email EMAIL --file backup.json");
  process.exit(1);
}
if (!url || !serviceKey) {
  console.error("Defina NEXT_PUBLIC_SUPABASE_URL (ou SUPABASE_URL) e SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
if (serviceKey.startsWith("NEXT_PUBLIC_")) {
  console.error("Service role inválida.");
  process.exit(1);
}

const raw = JSON.parse(await readFile(resolve(file), "utf8"));
const workouts = Array.isArray(raw.workouts) ? raw.workouts : [];
if (workouts.length === 0) {
  console.error("O arquivo não tem workouts.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });

const { data: allowed, error: allowError } = await supabase
  .from("authorized_emails")
  .select("email")
  .eq("email", email)
  .maybeSingle();
if (allowError) {
  console.error(allowError.message);
  process.exit(1);
}
if (!allowed) {
  console.error("E-mail fora da allowlist.");
  process.exit(1);
}

const { data: profile, error: profileError } = await supabase
  .from("profiles")
  .select("id, email")
  .eq("email", email)
  .maybeSingle();
if (profileError) {
  console.error(profileError.message);
  process.exit(1);
}
if (!profile) {
  console.error("Perfil ainda não existe. A pessoa precisa entrar uma vez via OAuth.");
  process.exit(1);
}

for (const workout of workouts) {
  if (!workout?.id || !workout?.name) continue;
  const { error: workoutError } = await supabase.from("workouts").upsert({
    id: workout.id,
    user_id: profile.id,
    name: workout.name,
    description: workout.description ?? "",
    muscle_groups: workout.muscleGroups ?? [],
    weekdays: workout.weekdays ?? [],
    created_at: workout.createdAt,
    updated_at: workout.updatedAt,
  });
  if (workoutError) {
    console.error(workoutError.message);
    process.exit(1);
  }
  const { error: deleteError } = await supabase
    .from("workout_exercises")
    .delete()
    .eq("workout_id", workout.id)
    .eq("user_id", profile.id);
  if (deleteError) {
    console.error(deleteError.message);
    process.exit(1);
  }
  const exercises = Array.isArray(workout.exercises) ? workout.exercises : [];
  if (exercises.length === 0) continue;
  const { error: insertError } = await supabase.from("workout_exercises").insert(
    exercises.map((exercise, position) => ({
      id: exercise.id,
      workout_id: workout.id,
      user_id: profile.id,
      position,
      catalog_id: exercise.catalogId,
      name: exercise.name,
      muscle_group: exercise.muscleGroup,
      gif_path: exercise.gifPath,
      sets: exercise.sets ?? 0,
      reps: exercise.reps ?? "",
      rest_seconds: exercise.restSeconds ?? 90,
      weight_kg: exercise.weightKg ?? 0,
      notes: exercise.notes ?? "",
    })),
  );
  if (insertError) {
    console.error(insertError.message);
    process.exit(1);
  }
}

console.log(`Importados ${workouts.length} treinos para ${profile.email} (${profile.id}).`);
