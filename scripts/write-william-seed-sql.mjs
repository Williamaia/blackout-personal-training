import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CREATED_AT = "2026-12-07T00:00:00.000Z";

function uuidFrom(id) {
  if (UUID_RE.test(id)) return id;
  const hex = createHash("md5").update(`blackout:${id}`).digest("hex");
  const variant = ((parseInt(hex.slice(16, 18), 16) & 0x3f) | 0x80)
    .toString(16)
    .padStart(2, "0");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-${variant}${hex.slice(18, 20)}-${hex.slice(20, 32)}`;
}

function sql(value) {
  if (value === null || value === undefined) return "null";
  return `'${String(value).replaceAll("'", "''")}'`;
}

function sqlArray(values) {
  return `ARRAY[${values.map(sql).join(", ")}]::text[]`;
}

function sqlIntArray(values) {
  return `ARRAY[${values.join(", ")}]::int[]`;
}

const catalog = JSON.parse(await readFile(resolve("data/exercises.json"), "utf8"));
const byId = new Map((catalog.exercises ?? []).map((item) => [item.id, item]));

function exercise(workoutKey, slug, catalogId, sets, reps, restSeconds) {
  const item = byId.get(catalogId);
  if (!item) throw new Error(`missing ${catalogId}`);
  return {
    id: uuidFrom(`blackout-seed-${workoutKey}-${slug}`),
    catalogId: item.id,
    name: item.name,
    muscleGroup: item.muscleGroup,
    gifPath: item.gifPath,
    sets,
    reps,
    restSeconds,
  };
}

const workouts = [
  {
    id: uuidFrom("blackout-seed-treino-a"),
    name: "Treino A",
    description: "Quadríceps e glúteos.",
    muscleGroups: ["Pernas", "Glúteos"],
    weekdays: [1],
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
    id: uuidFrom("blackout-seed-treino-b"),
    name: "Treino B",
    description: "Peito, costas e braços.",
    muscleGroups: ["Peitoral", "Costas", "Bíceps", "Tríceps"],
    weekdays: [2],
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
    id: uuidFrom("blackout-seed-treino-c"),
    name: "Treino C",
    description: "Posterior de coxa e glúteos.",
    muscleGroups: ["Pernas", "Glúteos"],
    weekdays: [3],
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
    id: uuidFrom("blackout-seed-treino-d"),
    name: "Treino D",
    description: "Fortalecimento da canela.",
    muscleGroups: ["Canela"],
    weekdays: [4],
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
    id: uuidFrom("blackout-seed-treino-e"),
    name: "Treino E",
    description: "Ombros, peito, costas e braços.",
    muscleGroups: ["Ombros", "Peitoral", "Costas", "Bíceps", "Tríceps"],
    weekdays: [5],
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

const lines = [
  "-- Recreate Treino A-E for William. Run in Supabase SQL Editor.",
  "do $$",
  "declare",
  "  uid uuid;",
  "begin",
  "  select id into uid from public.profiles where email = 'williamaiadias@gmail.com';",
  "  if uid is null then",
  "    raise exception 'Perfil do William nao encontrado';",
  "  end if;",
  "",
];

for (const workout of workouts) {
  lines.push(
    "  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)",
  );
  lines.push("  values (");
  lines.push(`    ${sql(workout.id)}::uuid,`);
  lines.push("    uid,");
  lines.push(`    ${sql(workout.name)},`);
  lines.push(`    ${sql(workout.description)},`);
  lines.push(`    ${sqlArray(workout.muscleGroups)},`);
  lines.push(`    ${sqlIntArray(workout.weekdays)},`);
  lines.push(`    timestamptz '${CREATED_AT}',`);
  lines.push(`    timestamptz '${CREATED_AT}'`);
  lines.push("  )");
  lines.push("  on conflict (id) do update set");
  lines.push("    user_id = excluded.user_id,");
  lines.push("    name = excluded.name,");
  lines.push("    description = excluded.description,");
  lines.push("    muscle_groups = excluded.muscle_groups,");
  lines.push("    weekdays = excluded.weekdays,");
  lines.push("    updated_at = excluded.updated_at;");
  lines.push("");
  lines.push(
    `  delete from public.workout_exercises where workout_id = ${sql(workout.id)}::uuid and user_id = uid;`,
  );
  lines.push("");
  workout.exercises.forEach((item, position) => {
    lines.push(
      "  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)",
    );
    lines.push("  values (");
    lines.push(`    ${sql(item.id)}::uuid,`);
    lines.push(`    ${sql(workout.id)}::uuid,`);
    lines.push("    uid,");
    lines.push(`    ${position},`);
    lines.push(`    ${sql(item.catalogId)},`);
    lines.push(`    ${sql(item.name)},`);
    lines.push(`    ${sql(item.muscleGroup)},`);
    lines.push(`    ${sql(item.gifPath)},`);
    lines.push(`    ${item.sets},`);
    lines.push(`    ${sql(item.reps)},`);
    lines.push(`    ${item.restSeconds},`);
    lines.push("    0,");
    lines.push("    ''");
    lines.push("  );");
    lines.push("");
  });
}

lines.push("end;");
lines.push("$$;");

await writeFile(resolve("scripts/seed-william-workouts.sql"), `${lines.join("\n")}\n`, "utf8");
console.log("wrote scripts/seed-william-workouts.sql");
console.log(workouts.map((workout) => `${workout.name}:${workout.exercises.length}`).join(", "));
