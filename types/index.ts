export interface CatalogExercise {
  id: string;
  name: string;
  muscleGroup: string;
  gifPath: string;
}

export interface CatalogFile {
  generatedAt: string;
  total: number;
  muscleGroups: string[];
  exercises: CatalogExercise[];
}

export const WEEKDAYS = [
  { id: 1, short: "Seg", label: "Segunda" },
  { id: 2, short: "Ter", label: "Terça" },
  { id: 3, short: "Qua", label: "Quarta" },
  { id: 4, short: "Qui", label: "Quinta" },
  { id: 5, short: "Sex", label: "Sexta" },
  { id: 6, short: "Sáb", label: "Sábado" },
  { id: 0, short: "Dom", label: "Domingo" },
] as const;

export interface WorkoutExercise {
  id: string;
  catalogId: string | null;
  name: string;
  muscleGroup: string;
  gifPath: string;
  sets: number;
  reps: string;
  restSeconds: number;
  weightKg: number;
  notes: string;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  muscleGroups: string[];
  weekdays: number[];
  exercises: WorkoutExercise[];
  createdAt: string;
  updatedAt: string;
}

export interface SetLog {
  id: string;
  setNumber: number;
  targetReps: string;
  reps: number;
  weightKg: number;
  completed: boolean;
  completedAt?: string;
}

export interface SessionExercise {
  id: string;
  workoutExerciseId: string;
  catalogId: string | null;
  name: string;
  muscleGroup: string;
  gifPath: string;
  restSeconds: number;
  notes: string;
  sets: SetLog[];
}

export interface RestTimer {
  running: boolean;
  durationSeconds: number;
  remainingMs: number;
  endsAt: number | null;
}

export interface ActiveSession {
  id: string;
  workoutId: string;
  workoutName: string;
  startedAt: string;
  currentExerciseIndex: number;
  exercises: SessionExercise[];
  rest: RestTimer | null;
}

export interface HistoryEntry {
  id: string;
  workoutId: string;
  workoutName: string;
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  exercises: SessionExercise[];
  totalVolume: number;
  totalSets: number;
  completedSets: number;
}

export interface BodyMetric {
  id: string;
  date: string;
  weightKg?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  armCm?: number;
  thighCm?: number;
  notes?: string;
}

export interface Profile {
  displayName: string;
  goal: string;
  weightKg: number | null;
  heightCm: number | null;
  defaultRestSeconds: number;
  autoStartRest: boolean;
  restSound: boolean;
  reduceMotion: boolean;
}

export interface AuthUser {
  id: string;
  email: string;
  avatarUrl: string | null;
  provider: string | null;
}

export interface BlackoutData {
  workouts: Workout[];
  history: HistoryEntry[];
  session: ActiveSession | null;
  profile: Profile;
  metrics: BodyMetric[];
  seedVersion?: number;
}
