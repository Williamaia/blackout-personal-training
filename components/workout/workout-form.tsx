"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { ExercisePicker } from "@/components/exercises/exercise-picker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/sheet";
import { Field, Input, Textarea } from "@/components/ui/input";
import { useBlackout, newWorkoutDraft } from "@/hooks/blackout-provider";
import { muscleGroups } from "@/lib/catalog";
import { createId } from "@/lib/utils";
import { muscleGroupsFromExercises } from "@/lib/workout";
import { WEEKDAYS, type Workout, type WorkoutExercise } from "@/types";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export function WorkoutForm({ workoutId }: { workoutId?: string }) {
  const { workouts, profile, saveWorkout, deleteWorkout } = useBlackout();
  const router = useRouter();
  const existing = workouts.find((item) => item.id === workoutId);
  const [draft, setDraft] = useState<Workout>(
    () => existing ?? newWorkoutDraft(),
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSave = draft.name.trim().length > 0 && draft.exercises.length > 0;

  function update(patch: Partial<Workout>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function updateExercise(id: string, patch: Partial<WorkoutExercise>) {
    setDraft((current) => ({
      ...current,
      exercises: current.exercises.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function moveExercise(id: string, direction: -1 | 1) {
    setDraft((current) => {
      const index = current.exercises.findIndex((item) => item.id === id);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= current.exercises.length) return current;
      const exercises = [...current.exercises];
      const [item] = exercises.splice(index, 1);
      exercises.splice(next, 0, item);
      return { ...current, exercises };
    });
  }

  function save() {
    if (!draft.name.trim()) {
      setError("Dê um nome ao treino.");
      return;
    }
    if (draft.exercises.length === 0) {
      setError("Adicione pelo menos um exercício.");
      return;
    }
    const workout: Workout = {
      ...draft,
      name: draft.name.trim(),
      description: draft.description.trim(),
      muscleGroups: muscleGroupsFromExercises(draft.exercises),
      updatedAt: new Date().toISOString(),
    };
    saveWorkout(workout);
    router.push(`/treinos/${workout.id}`);
  }

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">
          {existing ? "Editar" : "Novo treino"}
        </p>
        <h1 className="font-display text-4xl tracking-tight">
          {existing ? existing.name : "Montar divisão"}
        </h1>
      </header>

      <Field label="Nome">
        <Input
          value={draft.name}
          onChange={(event) => update({ name: event.target.value })}
          placeholder="Treino A, Push, Inferiores..."
        />
      </Field>
      <Field label="Descrição">
        <Textarea
          value={draft.description}
          onChange={(event) => update({ description: event.target.value })}
          placeholder="Foco, observações da divisão, aquecimento..."
        />
      </Field>

      <div>
        <p className="mb-2 text-[11px] font-display uppercase tracking-[0.22em] text-muted">
          Dias programados
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {WEEKDAYS.map((day) => {
            const active = draft.weekdays.includes(day.id);
            return (
              <button
                key={day.id}
                type="button"
                onClick={() =>
                  update({
                    weekdays: active
                      ? draft.weekdays.filter((item) => item !== day.id)
                      : [...draft.weekdays, day.id],
                  })
                }
                className={
                  active
                    ? "h-16 w-14 shrink-0 rounded-2xl bg-accent text-white"
                    : "h-16 w-14 shrink-0 rounded-2xl bg-surface text-muted"
                }
              >
                <span className="block text-[10px] uppercase tracking-[0.16em]">{day.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl">Exercícios</h2>
        <span className="text-xs uppercase tracking-[0.16em] text-muted">{draft.exercises.length}</span>
      </div>

      <div className="grid gap-3">
        {draft.exercises.map((exercise, index) => (
          <ExerciseEditor
            key={exercise.id}
            exercise={exercise}
            index={index}
            total={draft.exercises.length}
            onChange={(patch) => updateExercise(exercise.id, patch)}
            onMove={(direction) => moveExercise(exercise.id, direction)}
            onRemove={() =>
              setDraft((current) => ({
                ...current,
                exercises: current.exercises.filter((item) => item.id !== exercise.id),
              }))
            }
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => setPickerOpen(true)}>
          <Plus size={16} /> Catálogo
        </Button>
        <Button variant="secondary" onClick={() => setCustomOpen(true)}>
          Personalizado
        </Button>
      </div>

      {customOpen ? (
        <CustomExerciseForm
          defaultRestSeconds={profile.defaultRestSeconds}
          onCancel={() => setCustomOpen(false)}
          onAdd={(exercise) => {
            setDraft((current) => ({ ...current, exercises: [...current.exercises, exercise] }));
            setCustomOpen(false);
          }}
        />
      ) : null}

      {error ? <p className="text-sm text-accent">{error}</p> : null}

      <Button className="w-full" size="xl" onClick={save} disabled={!canSave}>
        Salvar treino
      </Button>

      {existing ? (
        <Button variant="danger" className="w-full" onClick={() => setConfirmDelete(true)}>
          Excluir treino
        </Button>
      ) : null}

      <ExercisePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        defaultRestSeconds={profile.defaultRestSeconds}
        onSelect={(exercise) =>
          setDraft((current) => ({ ...current, exercises: [...current.exercises, exercise] }))
        }
      />

      <ConfirmDialog
        open={confirmDelete}
        title="Excluir treino?"
        description="Essa divisão será removida deste dispositivo. O histórico já registrado permanece."
        confirmLabel="Excluir"
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          if (workoutId) deleteWorkout(workoutId);
          router.push("/treinos");
        }}
      />
    </div>
  );
}

function ExerciseEditor({
  exercise,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  exercise: WorkoutExercise;
  index: number;
  total: number;
  onChange: (patch: Partial<WorkoutExercise>) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <Card className="space-y-3">
      <div className="flex items-start gap-3">
        <ExerciseGif path={exercise.gifPath} name={exercise.name} compact className="h-16 w-16 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
            {String(index + 1).padStart(2, "0")} · {exercise.muscleGroup}
          </p>
          <h3 className="truncate font-display text-lg leading-tight">{exercise.name}</h3>
          <p className="text-xs text-muted">
            {exercise.sets} × {exercise.reps} · {exercise.weightKg || 0} kg · {exercise.restSeconds}s
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <button type="button" className="rounded-lg p-1 text-muted disabled:opacity-30" disabled={index === 0} onClick={() => onMove(-1)} aria-label="Subir exercício">
            <ChevronUp size={16} />
          </button>
          <button type="button" className="rounded-lg p-1 text-muted disabled:opacity-30" disabled={index === total - 1} onClick={() => onMove(1)} aria-label="Descer exercício">
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="flex-1" onClick={() => setOpen((value) => !value)}>
          {open ? "Ocultar" : "Ajustar"}
        </Button>
        <Button variant="ghost" size="icon" onClick={onRemove} aria-label="Remover exercício">
          <Trash2 size={16} />
        </Button>
      </div>
      {open ? (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Séries">
            <Input
              type="number"
              min={1}
              value={exercise.sets}
              onChange={(event) => onChange({ sets: Math.max(1, Number(event.target.value) || 1) })}
            />
          </Field>
          <Field label="Repetições">
            <Input value={exercise.reps} onChange={(event) => onChange({ reps: event.target.value })} />
          </Field>
          <Field label="Carga (kg)">
            <Input
              type="number"
              min={0}
              step="0.5"
              value={exercise.weightKg}
              onChange={(event) => onChange({ weightKg: Number(event.target.value) || 0 })}
            />
          </Field>
          <Field label="Descanso (s)">
            <Input
              type="number"
              min={0}
              value={exercise.restSeconds}
              onChange={(event) => onChange({ restSeconds: Math.max(0, Number(event.target.value) || 0) })}
            />
          </Field>
          <Field label="Observações" className="col-span-2">
            <Textarea value={exercise.notes} onChange={(event) => onChange({ notes: event.target.value })} />
          </Field>
        </div>
      ) : null}
    </Card>
  );
}

function CustomExerciseForm({
  defaultRestSeconds,
  onAdd,
  onCancel,
}: {
  defaultRestSeconds: number;
  onAdd: (exercise: WorkoutExercise) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("Personalizado");
  const groups = useMemo(() => ["Personalizado", ...muscleGroups], []);

  return (
    <Card className="space-y-3">
      <h3 className="font-display text-lg">Exercício personalizado</h3>
      <Field label="Nome">
        <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nome do movimento" />
      </Field>
      <Field label="Grupo muscular">
        <select
          value={muscleGroup}
          onChange={(event) => setMuscleGroup(event.target.value)}
          className="h-12 w-full rounded-2xl border border-line bg-surface px-4 text-white"
        >
          {groups.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button
          disabled={!name.trim()}
          onClick={() =>
            onAdd({
              id: createId(),
              catalogId: null,
              name: name.trim(),
              muscleGroup,
              gifPath: "",
              sets: 3,
              reps: "10",
              restSeconds: defaultRestSeconds,
              weightKg: 0,
              notes: "",
            })
          }
        >
          Incluir
        </Button>
      </div>
    </Card>
  );
}
