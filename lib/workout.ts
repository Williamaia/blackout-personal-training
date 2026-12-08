import { endOfWeek, isSameDay, startOfDay, startOfWeek } from "@/lib/dates";
import { createId, parseReps, unique } from "@/lib/utils";
import type {
  ActiveSession,
  HistoryEntry,
  RestTimer,
  SessionExercise,
  SetLog,
  Workout,
  WorkoutExercise,
} from "@/types";

export function muscleGroupsFromExercises(exercises: WorkoutExercise[]) {
  return unique(exercises.map((exercise) => exercise.muscleGroup).filter(Boolean));
}

export function lastCompletedLoad(
  history: HistoryEntry[],
  exercise: Pick<WorkoutExercise, "id" | "catalogId">,
): { reps: number; weightKg: number } | null {
  const chronological = [...history].sort(
    (a, b) => +new Date(b.finishedAt) - +new Date(a.finishedAt),
  );
  for (const entry of chronological) {
    const match =
      entry.exercises.find((item) => item.workoutExerciseId === exercise.id) ??
      (exercise.catalogId
        ? entry.exercises.find((item) => item.catalogId === exercise.catalogId)
        : undefined);
    if (!match) continue;
    const completed = match.sets.filter((set) => set.completed);
    if (completed.length === 0) continue;
    const last = completed.reduce((best, set) => (set.setNumber > best.setNumber ? set : best));
    return { reps: last.reps, weightKg: last.weightKg };
  }
  return null;
}

export function createSessionFromWorkout(
  workout: Workout,
  history: HistoryEntry[] = [],
): ActiveSession {
  return {
    id: createId(),
    workoutId: workout.id,
    workoutName: workout.name,
    startedAt: new Date().toISOString(),
    currentExerciseIndex: 0,
    rest: null,
    exercises: workout.exercises.map((exercise) => toSessionExercise(exercise, history)),
  };
}

export function toSessionExercise(
  exercise: WorkoutExercise,
  history: HistoryEntry[] = [],
): SessionExercise {
  const setCount = Math.max(1, exercise.sets || 1);
  const last = lastCompletedLoad(history, exercise);
  const reps = last?.reps ?? parseReps(exercise.reps);
  const weightKg = last?.weightKg ?? exercise.weightKg ?? 0;
  return {
    id: createId(),
    workoutExerciseId: exercise.id,
    catalogId: exercise.catalogId,
    name: exercise.name,
    muscleGroup: exercise.muscleGroup,
    gifPath: exercise.gifPath,
    restSeconds: exercise.restSeconds,
    notes: exercise.notes,
    sets: Array.from({ length: setCount }, (_, index) => ({
      id: createId(),
      setNumber: index + 1,
      targetReps: exercise.reps,
      reps,
      weightKg,
      completed: false,
    })),
  };
}

export function sessionVolume(exercises: SessionExercise[]) {
  return exercises.reduce((total, exercise) => {
    return (
      total +
      exercise.sets.reduce((sum, set) => {
        if (!set.completed) return sum;
        return sum + set.weightKg * set.reps;
      }, 0)
    );
  }, 0);
}

export function sessionSetCounts(exercises: SessionExercise[]) {
  const totalSets = exercises.reduce((sum, exercise) => sum + exercise.sets.length, 0);
  const completedSets = exercises.reduce(
    (sum, exercise) => sum + exercise.sets.filter((set) => set.completed).length,
    0,
  );
  return { totalSets, completedSets };
}

export function finishSession(session: ActiveSession): HistoryEntry {
  const { totalSets, completedSets } = sessionSetCounts(session.exercises);
  const finishedAt = new Date().toISOString();
  return {
    id: session.id,
    workoutId: session.workoutId,
    workoutName: session.workoutName,
    startedAt: session.startedAt,
    finishedAt,
    durationMs: Math.max(0, Date.now() - new Date(session.startedAt).getTime()),
    exercises: session.exercises,
    totalVolume: sessionVolume(session.exercises),
    totalSets,
    completedSets,
  };
}

export function createRestTimer(durationSeconds: number): RestTimer {
  const remainingMs = durationSeconds * 1000;
  return {
    running: false,
    durationSeconds,
    remainingMs,
    endsAt: null,
  };
}

export function copyLoadForward(
  sets: SetLog[],
  fromSetId: string,
  changes: Partial<Pick<SetLog, "reps" | "weightKg">>,
): SetLog[] {
  const from = sets.find((set) => set.id === fromSetId);
  return sets.map((set) => {
    if (set.id === fromSetId) return { ...set, ...changes };
    if (!from || set.completed || set.setNumber <= from.setNumber) return set;
    return { ...set, ...changes };
  });
}

export function applySessionLoadsToWorkout(workout: Workout, session: ActiveSession): Workout {
  return {
    ...workout,
    updatedAt: new Date().toISOString(),
    exercises: workout.exercises.map((exercise) => {
      const sessionExercise = session.exercises.find(
        (item) => item.workoutExerciseId === exercise.id,
      );
      if (!sessionExercise) return exercise;
      const completed = sessionExercise.sets.filter((set) => set.completed);
      if (completed.length === 0) return exercise;
      const last = completed.reduce((best, set) => (set.setNumber > best.setNumber ? set : best));
      if (last.weightKg <= 0 && last.reps <= 0) return exercise;
      return { ...exercise, weightKg: last.weightKg };
    }),
  };
}

export function resolveRest(rest: RestTimer | null, now = Date.now()): RestTimer | null {
  if (!rest) return null;
  if (rest.running && rest.endsAt) {
    const remainingMs = Math.max(0, rest.endsAt - now);
    if (remainingMs === 0) {
      return { ...rest, running: false, remainingMs: 0, endsAt: null };
    }
    return { ...rest, remainingMs };
  }
  return rest;
}

export function workoutForToday(workouts: Workout[], date = new Date()) {
  const weekday = date.getDay();
  return workouts.find((workout) => workout.weekdays.includes(weekday)) ?? null;
}

export function lastHistoryEntry(history: HistoryEntry[]) {
  return [...history].sort((a, b) => +new Date(b.finishedAt) - +new Date(a.finishedAt))[0] ?? null;
}

export function historyInRange(history: HistoryEntry[], start: Date, end: Date) {
  return history.filter((entry) => {
    const date = new Date(entry.finishedAt);
    return date >= start && date < end;
  });
}

export function weeklyStats(history: HistoryEntry[], date = new Date()) {
  const start = startOfWeek(date);
  const end = endOfWeek(date);
  const week = historyInRange(history, start, end);
  const durationMs = week.reduce((sum, entry) => sum + entry.durationMs, 0);
  const volume = week.reduce((sum, entry) => sum + entry.totalVolume, 0);
  return {
    count: week.length,
    durationMs,
    volume,
  };
}

export function currentStreak(history: HistoryEntry[], date = new Date()) {
  const days = unique(
    history.map((entry) => startOfDay(new Date(entry.finishedAt)).getTime()),
  ).sort((a, b) => b - a);

  if (days.length === 0) return 0;

  const cursor = startOfDay(date);
  if (!days.includes(cursor.getTime())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  if (!days.includes(cursor.getTime())) return 0;

  let streak = 0;
  while (days.includes(cursor.getTime())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function trainedToday(history: HistoryEntry[], date = new Date()) {
  return history.some((entry) => isSameDay(new Date(entry.finishedAt), date));
}

export function latestWeightByExercise(history: HistoryEntry[]) {
  const map = new Map<string, { name: string; weightKg: number; date: string }>();
  const chronological = [...history].sort(
    (a, b) => +new Date(a.finishedAt) - +new Date(b.finishedAt),
  );
  for (const entry of chronological) {
    for (const exercise of entry.exercises) {
      const completed = exercise.sets.filter((set) => set.completed && set.weightKg > 0);
      if (completed.length === 0) continue;
      const max = Math.max(...completed.map((set) => set.weightKg));
      map.set(exercise.name, {
        name: exercise.name,
        weightKg: max,
        date: entry.finishedAt,
      });
    }
  }
  return [...map.values()];
}

export function loadProgression(history: HistoryEntry[], exerciseName: string) {
  return [...history]
    .sort((a, b) => +new Date(a.finishedAt) - +new Date(b.finishedAt))
    .flatMap((entry) => {
      const exercise = entry.exercises.find((item) => item.name === exerciseName);
      if (!exercise) return [];
      const completed = exercise.sets.filter((set) => set.completed);
      if (completed.length === 0) return [];
      const maxWeight = Math.max(...completed.map((set) => set.weightKg));
      const volume = completed.reduce((sum, set) => sum + set.weightKg * set.reps, 0);
      return [
        {
          date: entry.finishedAt,
          maxWeight,
          volume,
        },
      ];
    });
}

export function weeklyVolumeSeries(history: HistoryEntry[], weeks = 8) {
  const now = new Date();
  const currentStart = startOfWeek(now);
  return Array.from({ length: weeks }, (_, index) => {
    const start = new Date(currentStart);
    start.setDate(currentStart.getDate() - (weeks - 1 - index) * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    const volume = historyInRange(history, start, end).reduce(
      (sum, entry) => sum + entry.totalVolume,
      0,
    );
    const label = start.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
    return { start: start.toISOString(), label, volume };
  });
}

export function monthlyFrequency(history: HistoryEntry[], months = 6) {
  const now = new Date();
  return Array.from({ length: months }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (months - 1 - index), 1);
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 1);
    const count = historyInRange(history, start, end).length;
    const label = date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
    return { label, count, start: start.toISOString() };
  });
}
