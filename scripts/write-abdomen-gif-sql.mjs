import { writeFile } from "node:fs/promises";
import { buildLorenaPlan, uuidFrom } from "./lorena-advanced-plan.mjs";

const plan = await buildLorenaPlan();
const workout = plan.workouts.find((item) => item.id.endsWith(":e"));
const lines = [
  "-- Link Treino E GIFs for Lorena. Safe to re-run.",
  "update public.workouts",
  "set muscle_groups = ARRAY['Abdômen']::text[]",
  `where id = '${uuidFrom(workout.id)}'::uuid;`,
  "",
];

for (const exercise of workout.exercises) {
  const notes = exercise.notes.replaceAll("'", "''");
  const gif = exercise.gifPath.replaceAll("'", "''");
  const group = exercise.muscleGroup.replaceAll("'", "''");
  lines.push("update public.workout_exercises set");
  lines.push(`  catalog_id = '${exercise.catalogId}',`);
  lines.push(`  muscle_group = '${group}',`);
  lines.push(`  gif_path = '${gif}',`);
  lines.push(`  notes = '${notes}'`);
  lines.push(`where id = '${uuidFrom(exercise.id)}'::uuid;`);
  lines.push("");
}

await writeFile("scripts/update-lorena-abdomen-gifs.sql", `${lines.join("\n")}\n`);
console.log(`wrote ${lines.filter((line) => line.startsWith("update")).length} updates`);
