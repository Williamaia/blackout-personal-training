"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import {
  deleteAllUserData,
  deleteHistoryRow,
  deleteMetricRow,
  deleteWorkoutRow,
  fetchCloudData,
  insertHistory,
  replaceAllUserData,
  saveProfileRow,
  upsertMetric,
  upsertWorkout,
} from "@/lib/cloud";
import { migrateWilliamSnapshot } from "@/lib/migrate-local";
import { clearDeviceCaches, loadSessionCache, saveSessionCache } from "@/lib/session-cache";
import { emptyData } from "@/lib/storage";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { createId } from "@/lib/utils";
import type {
  ActiveSession,
  AuthUser,
  BlackoutData,
  BodyMetric,
  HistoryEntry,
  Profile,
  Workout,
} from "@/types";

type State = BlackoutData & {
  ready: boolean;
  persistError: string | null;
  user: AuthUser | null;
};

type Action =
  | { type: "HYDRATE"; payload: BlackoutData; user: AuthUser | null }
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
const PERSIST_FAIL = "Não foi possível salvar no servidor. Tente de novo.";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { ...action.payload, user: action.user, ready: true, persistError: null };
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
      return { ...action.payload, user: state.user, ready: true, persistError: null };
    case "RESET":
      return { ...emptyData, user: state.user, ready: true, persistError: null };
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
  signOut: () => Promise<void>;
  persistError: string | null;
}

export function BlackoutProvider({
  children,
  supabaseUrl,
  supabaseAnonKey,
}: {
  children: ReactNode;
  supabaseUrl: string;
  supabaseAnonKey: string;
}) {
  const [state, dispatch] = useReducer(reducer, {
    ...emptyData,
    ready: false,
    persistError: null,
    user: null,
  });
  const skipProfilePersist = useRef(true);
  const profileRef = useRef(state.profile);
  profileRef.current = state.profile;

  const supabase = useMemo(() => {
    if (!supabaseUrl || !supabaseAnonKey) return null;
    return createBrowserSupabase(supabaseUrl, supabaseAnonKey);
  }, [supabaseUrl, supabaseAnonKey]);

  const reportPersist = useCallback((error: unknown) => {
    console.error(error);
    dispatch({ type: "PERSIST_ERROR", message: PERSIST_FAIL });
  }, []);

  const hydrate = useCallback(async () => {
    if (!supabase) {
      dispatch({ type: "HYDRATE", payload: emptyData, user: null });
      dispatch({
        type: "PERSIST_ERROR",
        message: "Login ainda não está configurado neste ambiente.",
      });
      return;
    }

    skipProfilePersist.current = true;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      dispatch({ type: "HYDRATE", payload: emptyData, user: null });
      return;
    }

    let migrationError: unknown = null;
    try {
      await migrateWilliamSnapshot(supabase, user.email);
    } catch (error) {
      migrationError = error;
    }

    try {
      const cloud = await fetchCloudData(supabase);
      const cached = loadSessionCache(user.id);
      const session =
        cached && cloud.data.workouts.some((workout) => workout.id === cached.workoutId)
          ? cached
          : null;
      if (cached && !session) {
        saveSessionCache(user.id, null);
      }
      dispatch({
        type: "HYDRATE",
        payload: { ...cloud.data, session },
        user: cloud.user,
      });
      if (migrationError) reportPersist(migrationError);
    } catch (error) {
      dispatch({
        type: "HYDRATE",
        payload: { ...emptyData, session: loadSessionCache(user.id) },
        user: {
          id: user.id,
          email: user.email ?? "",
          avatarUrl:
            (typeof user.user_metadata?.avatar_url === "string" && user.user_metadata.avatar_url) ||
            (typeof user.user_metadata?.picture === "string" && user.user_metadata.picture) ||
            null,
          provider: typeof user.app_metadata?.provider === "string" ? user.app_metadata.provider : null,
        },
      });
      reportPersist(error);
    }
  }, [reportPersist, supabase]);

  useEffect(() => {
    void hydrate();
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        skipProfilePersist.current = true;
        dispatch({ type: "HYDRATE", payload: emptyData, user: null });
        return;
      }
      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        void hydrate();
      }
    });
    return () => subscription.unsubscribe();
  }, [hydrate, supabase]);

  useEffect(() => {
    if (!state.ready || !state.user || !supabase) return;
    if (skipProfilePersist.current) {
      skipProfilePersist.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      void saveProfileRow(supabase, state.user!.id, profileRef.current).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    }, 400);
    return () => window.clearTimeout(timer);
  }, [reportPersist, state.profile, state.ready, state.user, supabase]);

  const saveWorkout = useCallback(
    (workout: Workout) => {
      dispatch({ type: "UPSERT_WORKOUT", workout });
      if (!supabase || !state.user) return;
      void upsertWorkout(supabase, state.user.id, workout).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const deleteWorkout = useCallback(
    (id: string) => {
      dispatch({ type: "DELETE_WORKOUT", id });
      if (state.user) {
        try {
          saveSessionCache(
            state.user.id,
            state.session?.workoutId === id ? null : state.session,
          );
        } catch (error) {
          reportPersist(error);
        }
      }
      if (!supabase || !state.user) return;
      void deleteWorkoutRow(supabase, state.user.id, id).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.session, state.user, supabase],
  );

  const setSession = useCallback(
    (session: ActiveSession | null) => {
      dispatch({ type: "SET_SESSION", session });
      if (!state.user) return;
      try {
        saveSessionCache(state.user.id, session);
      } catch (error) {
        reportPersist(error);
      }
    },
    [reportPersist, state.user],
  );

  const completeSession = useCallback(
    (entry: HistoryEntry) => {
      dispatch({ type: "ADD_HISTORY", entry });
      if (state.user) {
        try {
          saveSessionCache(state.user.id, null);
        } catch (error) {
          reportPersist(error);
        }
      }
      if (!supabase || !state.user) return;
      void insertHistory(supabase, state.user.id, entry).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const deleteHistory = useCallback(
    (id: string) => {
      dispatch({ type: "DELETE_HISTORY", id });
      if (!supabase || !state.user) return;
      void deleteHistoryRow(supabase, state.user.id, id).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const patchProfile = useCallback((profile: Partial<Profile>) => {
    dispatch({ type: "PATCH_PROFILE", profile });
  }, []);

  const saveMetric = useCallback(
    (metric: BodyMetric) => {
      dispatch({ type: "UPSERT_METRIC", metric });
      if (!supabase || !state.user) return;
      void upsertMetric(supabase, state.user.id, metric).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const deleteMetric = useCallback(
    (id: string) => {
      dispatch({ type: "DELETE_METRIC", id });
      if (!supabase || !state.user) return;
      void deleteMetricRow(supabase, state.user.id, id).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const importAll = useCallback(
    (payload: BlackoutData) => {
      skipProfilePersist.current = true;
      dispatch({ type: "IMPORT", payload });
      if (state.user) {
        try {
          saveSessionCache(state.user.id, payload.session);
        } catch (error) {
          reportPersist(error);
        }
      }
      if (!supabase || !state.user) return;
      void replaceAllUserData(supabase, state.user.id, payload).then(
        () => dispatch({ type: "PERSIST_ERROR", message: null }),
        reportPersist,
      );
    },
    [reportPersist, state.user, supabase],
  );

  const resetAll = useCallback(() => {
    skipProfilePersist.current = true;
    dispatch({ type: "RESET" });
    if (state.user) {
      try {
        saveSessionCache(state.user.id, null);
      } catch (error) {
        reportPersist(error);
      }
    }
    if (!supabase || !state.user) return;
    void deleteAllUserData(supabase, state.user.id).then(
      () => dispatch({ type: "PERSIST_ERROR", message: null }),
      reportPersist,
    );
  }, [reportPersist, state.user, supabase]);

  const signOut = useCallback(async () => {
    clearDeviceCaches();
    skipProfilePersist.current = true;
    dispatch({ type: "HYDRATE", payload: emptyData, user: null });
    if (supabase) {
      await supabase.auth.signOut();
    }
    window.location.assign("/login");
  }, [supabase]);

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
      signOut,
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
      signOut,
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
