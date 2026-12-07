"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { muscleGroups, searchCatalog } from "@/lib/catalog";
import { createId } from "@/lib/utils";
import type { CatalogExercise, WorkoutExercise } from "@/types";
import { useMemo, useState } from "react";

const PAGE_SIZE = 40;

export function ExercisePicker({
  open,
  onClose,
  onSelect,
  defaultRestSeconds,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (exercise: WorkoutExercise) => void;
  defaultRestSeconds: number;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const results = useMemo(() => searchCatalog(query, group), [query, group]);
  const visible = results.slice(0, limit);

  function add(exercise: CatalogExercise) {
    onSelect({
      id: createId(),
      catalogId: exercise.id,
      name: exercise.name,
      muscleGroup: exercise.muscleGroup,
      gifPath: exercise.gifPath,
      sets: 3,
      reps: "10",
      restSeconds: defaultRestSeconds,
      weightKg: 0,
      notes: "",
    });
    onClose();
    setQuery("");
    setLimit(PAGE_SIZE);
  }

  return (
    <Sheet open={open} onClose={onClose} title="Adicionar exercício">
      <div className="space-y-4 pb-6">
        <Input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setLimit(PAGE_SIZE);
          }}
          placeholder="Buscar exercício"
          autoFocus
        />
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <FilterChip
            active={group === null}
            onClick={() => {
              setGroup(null);
              setLimit(PAGE_SIZE);
            }}
          >
            Todos
          </FilterChip>
          {muscleGroups.map((item) => (
            <FilterChip
              key={item}
              active={group === item}
              onClick={() => {
                setGroup(item === group ? null : item);
                setLimit(PAGE_SIZE);
              }}
            >
              {item}
            </FilterChip>
          ))}
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          {results.length} exercícios
        </p>
        <div className="grid gap-2">
          {visible.map((exercise) => (
            <button
              key={exercise.id}
              type="button"
              onClick={() => add(exercise)}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-2 text-left transition hover:border-accent/40"
            >
              <ExerciseGif path={exercise.gifPath} name={exercise.name} compact className="h-16 w-16 shrink-0 rounded-xl" />
              <span className="min-w-0">
                <span className="block truncate font-medium text-white">{exercise.name}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-muted">
                  {exercise.muscleGroup}
                </span>
              </span>
            </button>
          ))}
        </div>
        {limit < results.length ? (
          <Button variant="outline" className="w-full" onClick={() => setLimit((value) => value + PAGE_SIZE)}>
            Carregar mais
          </Button>
        ) : null}
      </div>
    </Sheet>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "shrink-0 rounded-full bg-accent px-3 py-2 text-[11px] font-display uppercase tracking-[0.16em] text-white"
          : "shrink-0 rounded-full bg-surface-2 px-3 py-2 text-[11px] font-display uppercase tracking-[0.16em] text-muted"
      }
    >
      {children}
    </button>
  );
}
