"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useBlackout } from "@/hooks/blackout-provider";
import { createSessionFromWorkout } from "@/lib/workout";
import { WEEKDAYS } from "@/types";
import { useRouter } from "next/navigation";

export function WorkoutDetail({ id }: { id: string }) {
  const { workouts, history, session, setSession } = useBlackout();
  const router = useRouter();
  const workout = workouts.find((item) => item.id === id);

  if (!workout) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-3xl">Treino não encontrado</h1>
        <Button variant="outline" onClick={() => router.push("/treinos")}>
          Voltar
        </Button>
      </div>
    );
  }

  function start() {
    if (!workout) return;
    if (session?.workoutId === workout.id) {
      router.push("/treino");
      return;
    }
    setSession(createSessionFromWorkout(workout, history));
    router.push("/treino");
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">
          {workout.muscleGroups.join(" · ") || "Divisão"}
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight">{workout.name}</h1>
        {workout.description ? (
          <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted">{workout.description}</p>
        ) : null}
        {workout.weekdays.length > 0 ? (
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
            {WEEKDAYS.filter((day) => workout.weekdays.includes(day.id))
              .map((day) => day.label)
              .join(" · ")}
          </p>
        ) : null}
      </div>

      <Button size="xl" className="w-full" onClick={start}>
        {session?.workoutId === workout.id ? "Continuar treino" : "Iniciar treino"}
      </Button>
      <Button variant="outline" className="w-full" onClick={() => router.push(`/treinos/${workout.id}/editar`)}>
        Editar
      </Button>

      <div className="grid gap-3">
        {workout.exercises.map((exercise, index) => (
          <Card key={exercise.id} className="flex gap-3">
            <ExerciseGif path={exercise.gifPath} name={exercise.name} compact className="h-32 w-32 shrink-0 rounded-2xl" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                {String(index + 1).padStart(2, "0")} · {exercise.muscleGroup}
              </p>
              <h2 className="truncate font-display text-lg">{exercise.name}</h2>
              <p className="text-sm text-muted">
                {exercise.sets} séries · {exercise.reps} reps · {exercise.weightKg || 0} kg · {exercise.restSeconds}s
              </p>
              {exercise.notes ? <p className="mt-1 text-xs text-muted">{exercise.notes}</p> : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
