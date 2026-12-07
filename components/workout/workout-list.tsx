"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useBlackout } from "@/hooks/blackout-provider";
import { WEEKDAYS } from "@/types";
import { Dumbbell, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function WorkoutList() {
  const { workouts, session } = useBlackout();
  const router = useRouter();

  return (
    <div className="space-y-5">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">Divisão</p>
          <h1 className="font-display text-4xl tracking-tight">Treinos</h1>
        </div>
        <Button onClick={() => router.push("/treinos/novo")}>
          <Plus size={16} /> Novo
        </Button>
      </header>

      {workouts.length === 0 ? (
        <EmptyState
          icon={<Dumbbell size={28} />}
          title="Nenhum treino cadastrado"
          description="Crie Treino A, B, C ou a divisão que você usa. Você escolhe os exercícios reais da pasta e define séries, carga e descanso."
          action={
            <Button onClick={() => router.push("/treinos/novo")}>Cadastrar primeiro treino</Button>
          }
        />
      ) : (
        <div className="grid gap-3">
          {[...workouts]
            .sort((a, b) => {
              const order = ["Treino A", "Treino B", "Treino C", "Treino D", "Treino E"];
              const ai = order.indexOf(a.name);
              const bi = order.indexOf(b.name);
              if (ai === -1 && bi === -1) return a.name.localeCompare(b.name, "pt-BR");
              if (ai === -1) return 1;
              if (bi === -1) return -1;
              return ai - bi;
            })
            .map((workout) => (
            <Link key={workout.id} href={`/treinos/${workout.id}`}>
              <Card className="transition hover:border-white/15">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl">{workout.name}</h2>
                    <p className="mt-1 text-sm text-muted">
                      {workout.description || workout.muscleGroups.join(" · ") || "Sem grupo definido"}
                    </p>
                  </div>
                  {session?.workoutId === workout.id ? (
                    <span className="rounded-full bg-accent/15 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-accent">
                      Ativo
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm text-muted">{workout.exercises.length} exercícios</p>
                {workout.weekdays.length > 0 ? (
                  <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted">
                    {WEEKDAYS.filter((day) => workout.weekdays.includes(day.id))
                      .map((day) => day.short)
                      .join(" · ")}
                  </p>
                ) : null}
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
