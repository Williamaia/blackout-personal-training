/**
 * Admin-only: insert workouts for one allowlisted user.
 * Requires SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
 *
 *   node scripts/import-workouts.mjs --email someone@gmail.com --file ./backup.json
 *   node scripts/import-workouts.mjs --email williamaiadias@gmail.com --from-seed
 */
import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CREATED_AT = "2026-12-07T00:00:00.000Z";

function arg(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return null;
  return process.argv[index + 1] ?? null;
}

function hasFlag(name) {
  return process.argv.includes(`--${name}`);
}

async function loadEnvLocal() {
  try {
    const text = await readFile(resolve(".env.local"), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = value;
    }
  } catch {
    // Optional; CI can inject env without .env.local.
  }
}

function uuidFrom(id) {
  if (UUID_RE.test(id)) return id;
  const hex = createHash("md5").update(`blackout:${id}`).digest("hex");
  const variant = ((parseInt(hex.slice(16, 18), 16) & 0x3f) | 0x80).toString(16).padStart(2, "0");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-${variant}${hex.slice(18, 20)}-${hex.slice(20, 32)}`;
}

function remapWorkout(workout) {
  return {
    ...workout,
    id: uuidFrom(workout.id),
    exercises: (workout.exercises ?? []).map((exercise) => ({
      ...exercise,
      id: uuidFrom(exercise.id),
    })),
  };
}

async function seedWorkoutsFromCatalog() {
  const catalog = JSON.parse(await readFile(resolve("data/exercises.json"), "utf8"));
  const byId = new Map((catalog.exercises ?? []).map((item) => [item.id, item]));

  function exercise(workoutKey, slug, catalogId, sets, reps, restSeconds) {
    const item = byId.get(catalogId);
    if (!item) throw new Error(`Catálogo sem ${catalogId}`);
    return {
      id: `blackout-seed-${workoutKey}-${slug}`,
      catalogId: item.id,
      name: item.name,
      muscleGroup: item.muscleGroup,
      gifPath: item.gifPath,
      sets,
      reps,
      restSeconds,
      weightKg: 0,
      notes: "",
    };
  }

  return [
    {
      id: "blackout-seed-treino-a",
      name: "Treino A",
      description: "Quadríceps e glúteos.",
      muscleGroups: ["Pernas", "Glúteos"],
      weekdays: [1],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("a", "hack", "pernas__agachamento-na-maquina-hack", 4, "8-12", 90),
        exercise("a", "leg-press", "pernas__leg-press", 4, "10-12", 90),
        exercise("a", "extensora", "pernas__cadeira-extensora", 3, "12-15", 60),
        exercise("a", "afundo", "pernas__afundo-com-halteres", 3, "10-12", 75),
        exercise("a", "pelvica", "gluteos__elevacao-pelvica-com-barra", 4, "10-12", 90),
        exercise("a", "abducao", "gluteos__maquina-de-abducao-de-quadril", 3, "12-15", 60),
      ],
    },
    {
      id: "blackout-seed-treino-b",
      name: "Treino B",
      description: "Peito, costas e braços.",
      muscleGroups: ["Peitoral", "Costas", "Bíceps", "Tríceps"],
      weekdays: [2],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("b", "supino", "peitoral__supino-com-halteres", 4, "8-12", 90),
        exercise("b", "puxada", "costas__puxada-alta", 4, "8-12", 90),
        exercise("b", "remada", "costas__remada-sentada-com-cabo", 3, "10-12", 75),
        exercise("b", "crucifixo", "peitoral__crucifixo-com-halteres", 3, "12-15", 60),
        exercise("b", "rosca", "biceps__rosca-com-barra", 3, "8-12", 60),
        exercise("b", "triceps", "triceps__triceps-pulley-corda", 3, "10-12", 60),
      ],
    },
    {
      id: "blackout-seed-treino-c",
      name: "Treino C",
      description: "Posterior de coxa e glúteos.",
      muscleGroups: ["Pernas", "Glúteos"],
      weekdays: [3],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("c", "stiff", "pernas__stiff-com-barra", 4, "8-12", 90),
        exercise("c", "mesa", "pernas__mesa-flexora", 4, "10-12", 75),
        exercise("c", "flexora", "pernas__cadeira-flexora", 3, "10-12", 60),
        exercise("c", "pelvica", "gluteos__elevacao-pelvica-com-barra", 4, "10-12", 90),
        exercise("c", "coice", "gluteos__gluteo-coice-na-maquina", 3, "12-15", 60),
        exercise("c", "abducao", "gluteos__abducao-de-quadril-com-cabo", 3, "12-15", 60),
      ],
    },
    {
      id: "blackout-seed-treino-d",
      name: "Treino D",
      description: "Fortalecimento da canela.",
      muscleGroups: ["Canela"],
      weekdays: [4],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("d", "dorsiflexao", "mobilidade__dorsiflexao-plantar", 3, "15-20", 45),
        exercise("d", "extensores", "mobilidade__alongamento-dos-extensores-dos-dedos-dos-pes", 3, "12-15", 45),
        exercise("d", "tibial", "mobilidade__alongamento-do-tibial-posterior", 3, "12-15", 45),
        exercise("d", "panturrilha-pe", "panturrilhas__elevacao-de-panturrilha-na-maquina", 4, "12-15", 60),
        exercise("d", "panturrilha-sentado", "panturrilhas__elevacao-de-panturrilha-sentado-com-peso", 3, "12-15", 60),
        exercise("d", "alongamento-panturrilha", "mobilidade__alongamento-de-panturrilha-na-parede", 3, "12-15", 45),
      ],
    },
    {
      id: "blackout-seed-treino-e",
      name: "Treino E",
      description: "Ombros, peito, costas e braços.",
      muscleGroups: ["Ombros", "Peitoral", "Costas", "Bíceps", "Tríceps"],
      weekdays: [5],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("e", "militar", "ombros__desenvolvimento-militar-com-barra", 4, "8-12", 90),
        exercise("e", "inclinado", "peitoral__supino-inclinado-com-halteres", 3, "8-12", 90),
        exercise("e", "puxada", "costas__puxada-alta", 3, "8-12", 90),
        exercise("e", "lateral", "ombros__elevacao-lateral-de-bracos-com-halteres", 3, "12-15", 60),
        exercise("e", "rosca", "biceps__rosca-com-halteres", 3, "8-12", 60),
        exercise("e", "triceps", "triceps__triceps-pulley-barra", 3, "10-12", 60),
      ],
    },
  ];
}

await loadEnvLocal();

const email = (arg("email") ?? "").trim().toLowerCase();
const file = arg("file");
const fromSeed = hasFlag("from-seed");
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email || (!file && !fromSeed)) {
  console.error(
    "Uso: node scripts/import-workouts.mjs --email EMAIL --file backup.json\n   ou: node scripts/import-workouts.mjs --email EMAIL --from-seed",
  );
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

let rawWorkouts;
if (fromSeed) {
  rawWorkouts = await seedWorkoutsFromCatalog();
} else {
  const raw = JSON.parse(await readFile(resolve(file), "utf8"));
  rawWorkouts = Array.isArray(raw.workouts) ? raw.workouts : [];
}

const workouts = rawWorkouts.map(remapWorkout);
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
  console.error("Perfil ainda não existe. A pessoa precisa entrar uma vez.");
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
