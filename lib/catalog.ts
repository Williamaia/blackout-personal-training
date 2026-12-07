import catalogFile from "@/data/exercises.json";
import { normalizeSearch } from "@/lib/utils";
import type { CatalogExercise, CatalogFile } from "@/types";

const data = catalogFile as CatalogFile;

export const catalogExercises: CatalogExercise[] = data.exercises;
export const muscleGroups: string[] = data.muscleGroups;
export const catalogTotal = data.total;

const byId = new Map(catalogExercises.map((exercise) => [exercise.id, exercise]));

export function getCatalogExercise(id: string | null | undefined) {
  if (!id) return undefined;
  return byId.get(id);
}

export function searchCatalog(query: string, muscleGroup?: string | null) {
  const needle = normalizeSearch(query);
  return catalogExercises.filter((exercise) => {
    if (muscleGroup && exercise.muscleGroup !== muscleGroup) return false;
    if (!needle) return true;
    return (
      normalizeSearch(exercise.name).includes(needle) ||
      normalizeSearch(exercise.muscleGroup).includes(needle)
    );
  });
}
