import { resolveGif, type GifKey } from "@/data/gif-map";
import type { Workout, WorkoutExercise } from "@/types";

export const SEED_VERSION = 2;

export const SEED_WORKOUT_IDS = {
  a: "blackout-seed-treino-a",
  b: "blackout-seed-treino-b",
  c: "blackout-seed-treino-c",
  d: "blackout-seed-treino-d",
  e: "blackout-seed-treino-e",
} as const;

const CREATED_AT = "2026-12-07T00:00:00.000Z";

function exercise(
  workoutKey: string,
  slug: string,
  gifKey: GifKey,
  sets: number,
  reps: string,
  restSeconds: number,
  notes = "",
): WorkoutExercise {
  const gif = resolveGif(gifKey);
  return {
    id: `blackout-seed-${workoutKey}-${slug}`,
    catalogId: gif.catalogId,
    name: gif.name,
    muscleGroup: gif.muscleGroup,
    gifPath: gif.gifPath,
    sets,
    reps,
    restSeconds,
    weightKg: 0,
    notes,
  };
}

export const seedWorkouts: Workout[] = [
  {
    id: SEED_WORKOUT_IDS.a,
    name: "Treino A",
    description: "Quadríceps e glúteos.",
    muscleGroups: ["Pernas", "Glúteos"],
    weekdays: [1],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    exercises: [
      exercise("a", "hack", "agachamentoHack", 4, "8-12", 90),
      exercise("a", "leg-press", "legPress", 4, "10-12", 90),
      exercise("a", "extensora", "cadeiraExtensora", 3, "12-15", 60),
      exercise("a", "afundo", "afundoHalteres", 3, "10-12", 75),
      exercise("a", "pelvica", "elevacaoPelvicaBarra", 4, "10-12", 90),
      exercise("a", "abducao", "maquinaAbducao", 3, "12-15", 60),
    ],
  },
  {
    id: SEED_WORKOUT_IDS.b,
    name: "Treino B",
    description: "Peito, costas e braços.",
    muscleGroups: ["Peitoral", "Costas", "Bíceps", "Tríceps"],
    weekdays: [2],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    exercises: [
      exercise("b", "supino", "supinoHalteres", 4, "8-12", 90),
      exercise("b", "puxada", "puxadaAlta", 4, "8-12", 90),
      exercise("b", "remada", "remadaSentadaCabo", 3, "10-12", 75),
      exercise("b", "crucifixo", "crucifixoHalteres", 3, "12-15", 60),
      exercise("b", "rosca", "roscaBarra", 3, "8-12", 60),
      exercise("b", "triceps", "tricepsPulleyCorda", 3, "10-12", 60),
    ],
  },
  {
    id: SEED_WORKOUT_IDS.c,
    name: "Treino C",
    description: "Posterior de coxa e glúteos.",
    muscleGroups: ["Pernas", "Glúteos"],
    weekdays: [3],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    exercises: [
      exercise("c", "stiff", "stiffBarra", 4, "8-12", 90),
      exercise("c", "mesa", "mesaFlexora", 4, "10-12", 75),
      exercise("c", "flexora", "cadeiraFlexora", 3, "10-12", 60),
      exercise("c", "pelvica", "elevacaoPelvicaBarra", 4, "10-12", 90),
      exercise("c", "coice", "gluteoCoiceMaquina", 3, "12-15", 60),
      exercise("c", "abducao", "abducaoCabo", 3, "12-15", 60),
    ],
  },
  {
    id: SEED_WORKOUT_IDS.d,
    name: "Treino D",
    description: "Fortalecimento da canela.",
    muscleGroups: ["Canela"],
    weekdays: [4],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    exercises: [
      exercise("d", "dorsiflexao", "dorsiflexaoPlantar", 3, "15-20", 45),
      exercise("d", "extensores", "alongamentoExtensoresPes", 3, "12-15", 45),
      exercise("d", "tibial", "alongamentoTibial", 3, "12-15", 45),
      exercise("d", "panturrilha-pe", "panturrilhaMaquina", 4, "12-15", 60),
      exercise("d", "panturrilha-sentado", "panturrilhaSentado", 3, "12-15", 60),
      exercise("d", "alongamento-panturrilha", "alongamentoPanturrilhaParede", 3, "12-15", 45),
    ],
  },
  {
    id: SEED_WORKOUT_IDS.e,
    name: "Treino E",
    description: "Ombros, peito, costas e braços.",
    muscleGroups: ["Ombros", "Peitoral", "Costas", "Bíceps", "Tríceps"],
    weekdays: [5],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    exercises: [
      exercise("e", "militar", "desenvolvimentoMilitar", 4, "8-12", 90),
      exercise("e", "inclinado", "supinoInclinadoHalteres", 3, "8-12", 90),
      exercise("e", "puxada", "puxadaAlta", 3, "8-12", 90),
      exercise("e", "lateral", "elevacaoLateralHalteres", 3, "12-15", 60),
      exercise("e", "rosca", "roscaHalteres", 3, "8-12", 60),
      exercise("e", "triceps", "tricepsPulleyBarra", 3, "10-12", 60),
    ],
  },
];
