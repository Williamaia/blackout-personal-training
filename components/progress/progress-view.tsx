"use client";

import { BarChart, LineChart } from "@/components/progress/mini-chart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Textarea } from "@/components/ui/input";
import { useBlackout } from "@/hooks/blackout-provider";
import { formatShortDate, toDateInputValue } from "@/lib/dates";
import { createId, formatKg } from "@/lib/utils";
import { latestWeightByExercise, loadProgression, monthlyFrequency, weeklyVolumeSeries } from "@/lib/workout";
import type { BodyMetric } from "@/types";
import { LineChart as LineIcon } from "lucide-react";
import { useMemo, useState } from "react";

const TABS = ["Cargas", "Volume", "Frequência", "Corpo"] as const;

export function ProgressView() {
  const { history, metrics, saveMetric, deleteMetric, profile } = useBlackout();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Cargas");
  const lifts = latestWeightByExercise(history);
  const [selected, setSelected] = useState(lifts[0]?.name ?? "");
  const series = loadProgression(history, selected);
  const weekly = weeklyVolumeSeries(history);
  const monthly = monthlyFrequency(history);

  return (
    <div className="space-y-5">
      <header>
        <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">Desempenho</p>
        <h1 className="font-display text-4xl tracking-tight">Evolução</h1>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={
              item === tab
                ? "rounded-full bg-accent px-4 py-2 text-[11px] font-display uppercase tracking-[0.16em] text-white"
                : "rounded-full bg-surface px-4 py-2 text-[11px] font-display uppercase tracking-[0.16em] text-muted"
            }
          >
            {item}
          </button>
        ))}
      </div>

      {tab === "Cargas" ? (
        history.length === 0 ? (
          <EmptyState
            icon={<LineIcon size={28} />}
            title="Sem histórico de cargas"
            description="Conclua séries com a carga usada. A curva de cada exercício aparece aqui automaticamente."
          />
        ) : (
          <div className="space-y-4">
            <Field label="Exercício">
              <select
                value={selected}
                onChange={(event) => setSelected(event.target.value)}
                className="h-12 w-full rounded-2xl border border-line bg-surface px-4 text-white"
              >
                {lifts.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>
            {series.length === 0 ? (
              <p className="text-sm text-muted">Ainda não há séries concluídas para esse movimento.</p>
            ) : (
              <Card>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Carga máxima</p>
                <p className="mt-1 font-display text-2xl">{formatKg(series[series.length - 1].maxWeight)}</p>
                <LineChart
                  values={series.map((item) => item.maxWeight)}
                  labels={series.map((item) => formatShortDate(item.date))}
                  suffix="kg"
                />
              </Card>
            )}
          </div>
        )
      ) : null}

      {tab === "Volume" ? (
        history.length === 0 ? (
          <EmptyState
            title="Volume ainda zerado"
            description="O volume é a soma de carga × repetições das séries concluídas. Ele começa a aparecer após o primeiro treino."
          />
        ) : (
          <Card>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Volume semanal (kg)</p>
            <BarChart values={weekly.map((item) => item.volume)} labels={weekly.map((item) => item.label)} />
          </Card>
        )
      ) : null}

      {tab === "Frequência" ? (
        history.length === 0 ? (
          <EmptyState
            title="Frequência vazia"
            description="Cada treino finalizado conta para o mês. Não há dados fictícios aqui."
          />
        ) : (
          <Card>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Treinos por mês</p>
            <BarChart values={monthly.map((item) => item.count)} labels={monthly.map((item) => item.label)} />
          </Card>
        )
      ) : null}

      {tab === "Corpo" ? <BodyMetrics metrics={metrics} onSave={saveMetric} onDelete={deleteMetric} currentWeight={profile.weightKg} /> : null}
    </div>
  );
}

function BodyMetrics({
  metrics,
  onSave,
  onDelete,
  currentWeight,
}: {
  metrics: BodyMetric[];
  onSave: (metric: BodyMetric) => void;
  onDelete: (id: string) => void;
  currentWeight: number | null;
}) {
  const [date, setDate] = useState(toDateInputValue());
  const [weightKg, setWeightKg] = useState(currentWeight?.toString() ?? "");
  const [chestCm, setChestCm] = useState("");
  const [waistCm, setWaistCm] = useState("");
  const [hipsCm, setHipsCm] = useState("");
  const [armCm, setArmCm] = useState("");
  const [thighCm, setThighCm] = useState("");
  const [notes, setNotes] = useState("");

  const weights = useMemo(
    () =>
      [...metrics]
        .filter((item) => typeof item.weightKg === "number")
        .sort((a, b) => +new Date(a.date) - +new Date(b.date)),
    [metrics],
  );

  function submit() {
    const metric: BodyMetric = {
      id: createId(),
      date: new Date(`${date}T12:00:00`).toISOString(),
      notes: notes.trim() || undefined,
    };
    if (weightKg) metric.weightKg = Number(weightKg);
    if (chestCm) metric.chestCm = Number(chestCm);
    if (waistCm) metric.waistCm = Number(waistCm);
    if (hipsCm) metric.hipsCm = Number(hipsCm);
    if (armCm) metric.armCm = Number(armCm);
    if (thighCm) metric.thighCm = Number(thighCm);
    onSave(metric);
    setNotes("");
  }

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <h2 className="font-display text-xl">Novo registro</h2>
        <Field label="Data">
          <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Peso (kg)">
            <Input inputMode="decimal" value={weightKg} onChange={(event) => setWeightKg(event.target.value)} />
          </Field>
          <Field label="Peito (cm)">
            <Input inputMode="decimal" value={chestCm} onChange={(event) => setChestCm(event.target.value)} />
          </Field>
          <Field label="Cintura (cm)">
            <Input inputMode="decimal" value={waistCm} onChange={(event) => setWaistCm(event.target.value)} />
          </Field>
          <Field label="Quadril (cm)">
            <Input inputMode="decimal" value={hipsCm} onChange={(event) => setHipsCm(event.target.value)} />
          </Field>
          <Field label="Braço (cm)">
            <Input inputMode="decimal" value={armCm} onChange={(event) => setArmCm(event.target.value)} />
          </Field>
          <Field label="Coxa (cm)">
            <Input inputMode="decimal" value={thighCm} onChange={(event) => setThighCm(event.target.value)} />
          </Field>
        </div>
        <Field label="Notas">
          <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} />
        </Field>
        <Button className="w-full" onClick={submit}>
          Salvar medidas
        </Button>
      </Card>

      {weights.length > 1 ? (
        <Card>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Peso corporal</p>
          <LineChart
            values={weights.map((item) => item.weightKg ?? 0)}
            labels={weights.map((item) => formatShortDate(item.date))}
            suffix="kg"
          />
        </Card>
      ) : null}

      {metrics.length === 0 ? (
        <EmptyState
          title="Nenhuma medida registrada"
          description="Informe peso e circunferências quando quiser. Os gráficos só usam o que você salvar."
        />
      ) : (
        metrics.map((metric) => (
          <Card key={metric.id} className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{formatShortDate(metric.date)}</p>
              <p className="mt-1 text-sm text-white">
                {[
                  metric.weightKg ? `${metric.weightKg} kg` : null,
                  metric.chestCm ? `peito ${metric.chestCm}` : null,
                  metric.waistCm ? `cintura ${metric.waistCm}` : null,
                  metric.hipsCm ? `quadril ${metric.hipsCm}` : null,
                  metric.armCm ? `braço ${metric.armCm}` : null,
                  metric.thighCm ? `coxa ${metric.thighCm}` : null,
                ]
                  .filter(Boolean)
                  .join(" · ") || "Registro sem números"}
              </p>
              {metric.notes ? <p className="mt-1 text-xs text-muted">{metric.notes}</p> : null}
            </div>
            <button type="button" className="text-[11px] uppercase tracking-[0.16em] text-accent" onClick={() => onDelete(metric.id)}>
              Excluir
            </button>
          </Card>
        ))
      )}
    </div>
  );
}
