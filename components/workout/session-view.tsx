"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { RestTimer } from "@/components/workout/rest-timer";
import { useBlackout } from "@/hooks/blackout-provider";
import { playRestEndSound, vibrate } from "@/lib/utils";
import {
  applySessionLoadsToWorkout,
  copyLoadForward,
  createRestTimer,
  finishSession,
  sessionSetCounts,
} from "@/lib/workout";
import type { ActiveSession, SetLog } from "@/types";
import { Check, ChevronLeft, ChevronRight, Flag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function SessionView() {
  const { session, setSession, completeSession, profile, ready, workouts, saveWorkout } = useBlackout();
  const router = useRouter();
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (ready && !session && !done) router.replace("/treinos");
  }, [ready, session, done, router]);

  if (!session) return null;
  const current = session;

  const index = Math.min(current.currentExerciseIndex, current.exercises.length - 1);
  const exercise = current.exercises[index];
  const counts = sessionSetCounts(current.exercises);
  const progress = counts.totalSets === 0 ? 0 : counts.completedSets / counts.totalSets;
  const isLastExercise = index === current.exercises.length - 1;
  const allDone = counts.completedSets === counts.totalSets && counts.totalSets > 0;

  function patch(next: ActiveSession) {
    setSession(next);
  }

  function updateSet(setId: string, changes: Partial<SetLog>) {
    patch({
      ...current,
      exercises: current.exercises.map((item, itemIndex) => {
        if (itemIndex !== index) return item;
        const nextSets =
          changes.reps !== undefined || changes.weightKg !== undefined
            ? copyLoadForward(item.sets, setId, {
                ...(changes.reps !== undefined ? { reps: changes.reps } : {}),
                ...(changes.weightKg !== undefined ? { weightKg: changes.weightKg } : {}),
              })
            : item.sets;
        return {
          ...item,
          sets: nextSets.map((set) => (set.id === setId ? { ...set, ...changes } : set)),
        };
      }),
    });
  }

  function completeSet(set: SetLog) {
    const nextCompleted = !set.completed;
    const updated: ActiveSession = {
      ...current,
      exercises: current.exercises.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              sets: item.sets.map((entry) =>
                entry.id === set.id
                  ? {
                      ...entry,
                      completed: nextCompleted,
                      completedAt: nextCompleted ? new Date().toISOString() : undefined,
                    }
                  : entry,
              ),
            }
          : item,
      ),
    };

    if (nextCompleted) {
      vibrate(18);
      const { totalSets, completedSets } = sessionSetCounts(updated.exercises);
      const shouldRest =
        profile.autoStartRest &&
        exercise.restSeconds > 0 &&
        completedSets < totalSets;
      updated.rest = shouldRest ? createRestTimer(exercise.restSeconds) : updated.rest;
    }
    patch(updated);
  }

  function finish() {
    const entry = finishSession(current);
    const workout = workouts.find((item) => item.id === current.workoutId);
    if (workout) {
      saveWorkout(applySessionLoadsToWorkout(workout, current));
    }
    completeSession(entry);
    setDone(true);
    router.replace(`/historico/${entry.id}`);
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col bg-bg px-4 pb-6 pt-4">
      <header className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface text-white"
          aria-label="Minimizar treino"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="min-w-0 text-center">
          <p className="truncate text-[11px] font-display uppercase tracking-[0.22em] text-muted">
            {current.workoutName}
          </p>
          <p className="font-display text-lg">
            {index + 1}/{current.exercises.length}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmFinish(true)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface text-accent"
          aria-label="Finalizar treino"
        >
          <Flag size={16} />
        </button>
      </header>

      <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-accent transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={exercise.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: profile.reduceMotion ? 0 : 0.22 }}
          className="space-y-4"
        >
          <ExerciseGif path={exercise.gifPath} name={exercise.name} className="h-44 w-full" />
          <div>
            <p className="text-[11px] font-display uppercase tracking-[0.2em] text-accent">
              {exercise.muscleGroup}
            </p>
            <h1 className="mt-1 font-display text-3xl leading-tight tracking-tight">{exercise.name}</h1>
            {exercise.notes ? <p className="mt-2 text-sm text-muted">{exercise.notes}</p> : null}
          </div>

          {current.rest ? (
            <RestTimer
              rest={current.rest}
              onChange={(rest) => patch({ ...current, rest })}
              onFinished={() => {
                if (profile.restSound) playRestEndSound();
                vibrate([20, 40, 20]);
              }}
            />
          ) : null}

          <div className="space-y-2">
            {exercise.sets.map((set) => (
              <SetRow key={set.id} set={set} onToggle={() => completeSet(set)} onChange={(changes) => updateSet(set.id, changes)} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="sticky bottom-0 mt-auto grid grid-cols-2 gap-3 bg-bg/95 py-3 backdrop-blur-md">
        <Button
          variant="outline"
          disabled={index === 0}
          onClick={() => patch({ ...current, currentExerciseIndex: index - 1, rest: null })}
        >
          <ChevronLeft size={16} /> Anterior
        </Button>
        {isLastExercise ? (
          <Button onClick={() => (allDone ? finish() : setConfirmFinish(true))}>
            Finalizar
          </Button>
        ) : (
          <Button onClick={() => patch({ ...current, currentExerciseIndex: index + 1, rest: null })}>
            Próximo <ChevronRight size={16} />
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={confirmFinish}
        title="Finalizar treino?"
        description="O que já foi marcado como concluído entra no histórico. Séries pendentes ficam registradas como não feitas."
        confirmLabel="Finalizar"
        tone="primary"
        onClose={() => setConfirmFinish(false)}
        onConfirm={finish}
      />
    </div>
  );
}

function SetRow({
  set,
  onToggle,
  onChange,
}: {
  set: SetLog;
  onToggle: () => void;
  onChange: (changes: Partial<SetLog>) => void;
}) {
  return (
    <Card className={set.completed ? "border-accent/40 bg-accent/10" : ""}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          className={
            set.completed
              ? "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white"
              : "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface-2 text-muted"
          }
          aria-pressed={set.completed}
          aria-label={`Marcar série ${set.setNumber} como ${set.completed ? "pendente" : "concluída"}`}
        >
          {set.completed ? <Check size={18} /> : set.setNumber}
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-display uppercase tracking-[0.16em] text-muted">
            Série {set.setNumber} · alvo {set.targetReps}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <label className="grid gap-1">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">Reps</span>
              <Input
                inputMode="numeric"
                value={set.reps}
                onChange={(event) => onChange({ reps: Number(event.target.value) || 0 })}
                className="h-10"
              />
            </label>
            <label className="grid gap-1">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">Carga</span>
              <Input
                inputMode="decimal"
                value={set.weightKg}
                onChange={(event) => onChange({ weightKg: Number(event.target.value) || 0 })}
                className="h-10"
              />
            </label>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function SessionGate() {
  const { ready } = useBlackout();
  if (!ready) {
    return <div className="min-h-dvh bg-bg" />;
  }
  return <SessionView />;
}
