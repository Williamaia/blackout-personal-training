"use client";

import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useBlackout } from "@/hooks/blackout-provider";
import { formatDateTime } from "@/lib/dates";
import { formatDuration, formatKg } from "@/lib/utils";
import { History } from "lucide-react";
import Link from "next/link";

export function HistoryList() {
  const { history } = useBlackout();
  const items = [...history].sort((a, b) => +new Date(b.finishedAt) - +new Date(a.finishedAt));

  return (
    <div className="space-y-5">
      <header>
        <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">Registro</p>
        <h1 className="font-display text-4xl tracking-tight">Histórico</h1>
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={<History size={28} />}
          title="Nenhum treino finalizado"
          description="Quando você concluir um treino, ele aparece aqui com duração, volume e cada série registrada."
        />
      ) : (
        <div className="grid gap-3">
          {items.map((entry) => (
            <Link key={entry.id} href={`/historico/${entry.id}`}>
              <Card className="transition hover:border-white/15">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  {formatDateTime(entry.finishedAt)}
                </p>
                <h2 className="mt-1 font-display text-2xl">{entry.workoutName}</h2>
                <p className="mt-2 text-sm text-muted">
                  {formatDuration(entry.durationMs)} · {entry.completedSets}/{entry.totalSets} séries ·{" "}
                  {formatKg(entry.totalVolume)}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
