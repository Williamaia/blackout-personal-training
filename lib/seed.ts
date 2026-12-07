import { SEED_VERSION, seedWorkouts } from "@/data/seed-workouts";
import type { BlackoutData } from "@/types";

export { SEED_VERSION, SEED_WORKOUT_IDS } from "@/data/seed-workouts";

export function mergeSeedWorkouts(data: BlackoutData): BlackoutData {
  const withoutLegacy = data.workouts.filter((workout) => !workout.id.startsWith("blackout:seed:"));
  const strippedLegacy = withoutLegacy.length !== data.workouts.length;
  const applied = data.seedVersion ?? 0;

  let workouts = withoutLegacy;
  if (applied < SEED_VERSION) {
    const existingIds = new Set(workouts.map((workout) => workout.id));
    workouts = [...workouts, ...seedWorkouts.filter((workout) => !existingIds.has(workout.id))];
  }

  if (!strippedLegacy && applied >= SEED_VERSION) return data;

  return {
    ...data,
    workouts,
    seedVersion: Math.max(applied, SEED_VERSION),
  };
}
