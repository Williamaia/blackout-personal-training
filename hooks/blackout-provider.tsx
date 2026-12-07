"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import { emptyData, loadData, saveData } from "@/lib/storage";
import { mergeSeedWorkouts } from "@/lib/seed";
import { createId } from "@/lib/utils";
import type {
  ActiveSession,
  BlackoutData,
  BodyMetric,
  HistoryEntry,
  Profile,
  Workout,
} from "@/types";

type State = BlackoutData & { ready: boolean; persistError: string | null };

type Action =
  | { type: "HYDRATE"; payload: BlackoutData }
  | { type: "UPSERT_WORKOUT"; workout: Workout }
  | { type: "DELETE_WORKOUT"; id: string }
  | { type: "SET_SESSION"; session: ActiveSession | null }
  | { type: "ADD_HISTORY"; entry: HistoryEntry }
  | { type: "DELETE_HISTORY"; id: string }
  | { type: "PATCH_PROFILE"; profile: Partial<Profile> }
  | { type: "UPSERT_METRIC"; metric: BodyMetric }
  | { type: "DELETE_METRIC"; id: string }
  | { type: "IMPORT"; payload: BlackoutData }
  | { type: "RESET" }
  | { type: "PERSIST_ERROR"; message: string | null };

const BlackoutContext = createContext<BlackoutContextValue | null>(null);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { ...mergeSeedWorkouts(action.payload), ready: true, persistError: null };
    case "UPSERT_WORKOUT": {
      const exists = state.workouts.some((item) => item.id === action.workout.id);
      return {
        ...state,
        workouts: exists
          ? state.workouts.map((item) => (item.id === action.workout.id ? action.workout : item))
          : [...state.workouts, action.workout],
      };
    }
    case "DELETE_WORKOUT":
      return {
        ...state,
        workouts: state.workouts.filter((item) => item.id !== action.id),
        session: state.session?.workoutId === action.id ? null : state.session,
      };
    case "SET_SESSION":
      return { ...state, session: action.session };
    case "ADD_HISTORY":
      return {
        ...state,
        history: [action.entry, ...state.history],
        session: null,
      };
    case "DELETE_HISTORY":
      return { ...state, history: state.history.filter((item) => item.id !== action.id) };
    case "PATCH_PROFILE":
      return { ...state, profile: { ...state.profile, ...action.profile } };
    case "UPSERT_METRIC": {
      const exists = state.metrics.some((item) => item.id === action.metric.id);
      const metrics = exists
        ? state.metrics.map((item) => (item.id === action.metric.id ? action.metric : item))
        : [...state.metrics, action.metric];
      const sorted = metrics.sort((a, b) => +new Date(b.date) - +new Date(a.date));
      const latestWeight = sorted.find((item) => typeof item.weightKg === "number")?.weightKg;
      return {
        ...state,
        metrics: sorted,
        profile:
          typeof latestWeight === "number"
            ? { ...state.profile, weightKg: latestWeight }
            : state.profile,
      };
    }
    case "DELETE_METRIC":
      return { ...state, metrics: state.metrics.filter((item) => item.id !== action.id) };
    case "IMPORT":
      return { ...action.payload, ready: true, persistError: null };
    case "RESET":
      return { ...mergeSeedWorkouts(emptyData), ready: true, persistError: null };
    case "PERSIST_ERROR":
      return { ...state, persistError: action.message };
    default:
      return state;
  }
}

interface BlackoutContextValue extends State {
  saveWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;
  setSession: (session: ActiveSession | null) => void;
  completeSession: (entry: HistoryEntry) => void;
  deleteHistory: (id: string) => void;
  patchProfile: (profile: Partial<Profile>) => void;
  saveMetric: (metric: BodyMetric) => void;
  deleteMetric: (id: string) => void;
  importAll: (payload: BlackoutData) => void;
  resetAll: () => void;
  persistError: string | null;
}

export function BlackoutProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    ...emptyData,
    ready: false,
    persistError: null,
  });
  const skipPersist = useRef(true);

  useEffect(() => {
    const merged = mergeSeedWorkouts(loadData());
    dispatch({ type: "HYDRATE", payload: merged });
    try {
      saveData(merged);
    } catch {
      dispatch({
        type: "PERSIST_ERROR",
        message: "Não foi possível salvar os dados neste dispositivo.",
      });
    }
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    if (skipPersist.current) {
      skipPersist.current = false;
      return;
    }
    try {
      saveData({
        workouts: state.workouts,
        history: state.history,
        session: state.session,
        profile: state.profile,
        metrics: state.metrics,
        seedVersion: state.seedVersion,
      });
      dispatch({ type: "PERSIST_ERROR", message: null });
    } catch {
      dispatch({
        type: "PERSIST_ERROR",
        message: "Não foi possível salvar os dados neste dispositivo.",
      });
    }
  }, [state.ready, state.workouts, state.history, state.session, state.profile, state.metrics, state.seedVersion]);

  const saveWorkout = useCallback((workout: Workout) => {
    dispatch({ type: "UPSERT_WORKOUT", workout });
  }, []);

  const deleteWorkout = useCallback((id: string) => {
    dispatch({ type: "DELETE_WORKOUT", id });
  }, []);

  const setSession = useCallback((session: ActiveSession | null) => {
    dispatch({ type: "SET_SESSION", session });
  }, []);

  const completeSession = useCallback((entry: HistoryEntry) => {
    dispatch({ type: "ADD_HISTORY", entry });
  }, []);

  const deleteHistory = useCallback((id: string) => {
    dispatch({ type: "DELETE_HISTORY", id });
  }, []);

  const patchProfile = useCallback((profile: Partial<Profile>) => {
    dispatch({ type: "PATCH_PROFILE", profile });
  }, []);

  const saveMetric = useCallback((metric: BodyMetric) => {
    dispatch({ type: "UPSERT_METRIC", metric });
  }, []);

  const deleteMetric = useCallback((id: string) => {
    dispatch({ type: "DELETE_METRIC", id });
  }, []);

  const importAll = useCallback((payload: BlackoutData) => {
    skipPersist.current = false;
    dispatch({ type: "IMPORT", payload });
  }, []);

  const resetAll = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const value = useMemo<BlackoutContextValue>(
    () => ({
      ...state,
      saveWorkout,
      deleteWorkout,
      setSession,
      completeSession,
      deleteHistory,
      patchProfile,
      saveMetric,
      deleteMetric,
      importAll,
      resetAll,
    }),
    [
      state,
      saveWorkout,
      deleteWorkout,
      setSession,
      completeSession,
      deleteHistory,
      patchProfile,
      saveMetric,
      deleteMetric,
      importAll,
      resetAll,
    ],
  );

  return <BlackoutContext.Provider value={value}>{children}</BlackoutContext.Provider>;
}

export function useBlackout() {
  const context = useContext(BlackoutContext);
  if (!context) {
    throw new Error("useBlackout deve ser usado dentro de BlackoutProvider.");
  }
  return context;
}

export function newWorkoutDraft(): Workout {
  const now = new Date().toISOString();
  return {
    id: createId(),
    name: "",
    description: "",
    muscleGroups: [],
    weekdays: [],
    exercises: [],
    createdAt: now,
    updatedAt: now,
  };
}

export function useOptionalBlackout() {
  return useContext(BlackoutContext);
}
