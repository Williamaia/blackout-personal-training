"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/sheet";
import { useBlackout } from "@/hooks/blackout-provider";
import { formatDateTime } from "@/lib/dates";
import { formatDuration, formatKg } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function HistoryDetail({ id }: { id: string }) {
  const { history, deleteHistory } = useBlackout();
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const entry = history.find((item) => item.id === id);

  if (!entry) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-3xl">Registro não encontrado</h1>
        <Button variant="outline" onClick={() => router.push("/historico")}>
          Voltar
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">Treino concluído</p>
        <h1 className="mt-2 font-display text-4xl tracking-tight">{entry.workoutName}</h1>
        <p className="mt-2 text-sm text-muted">{formatDateTime(entry.finishedAt)}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Mini label="Duração" value={formatDuration(entry.durationMs)} />
        <Mini label="Séries" value={`${entry.completedSets}/${entry.totalSets}`} />
        <Mini label="Volume" value={formatKg(entry.totalVolume)} />
      </div>

      <div className="grid gap-3">
        {entry.exercises.map((exercise) => (
          <Card key={exercise.id} className="space-y-3">
            <div className="flex gap-3">
              <ExerciseGif path={exercise.gifPath} name={exercise.name} compact className="h-16 w-16 rounded-xl" />
              <div>
                <h2 className="font-display text-lg">{exercise.name}</h2>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{exercise.muscleGroup}</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              {exercise.sets.map((set) => (
                <li key={set.id} className="flex items-center justify-between rounded-xl bg-bg px-3 py-2">
                  <span className="text-muted">Série {set.setNumber}</span>
                  <span className={set.completed ? "text-white" : "text-muted"}>
                    {set.reps} reps · {formatKg(set.weightKg)} {set.completed ? "" : "· pendente"}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Button variant="danger" className="w-full" onClick={() => setConfirm(true)}>
        Excluir registro
      </Button>
      <ConfirmDialog
        open={confirm}
        title="Excluir este treino do histórico?"
        description="Essa ação remove o registro deste dispositivo. A evolução calculada deixa de considerar esse treino."
        confirmLabel="Excluir"
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          deleteHistory(entry.id);
          router.push("/historico");
        }}
      />
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <Card className="px-3 py-4">
      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 font-display text-sm text-white">{value}</p>
    </Card>
  );
}
