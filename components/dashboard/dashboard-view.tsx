"use client";

import { ExerciseGif } from "@/components/exercises/exercise-gif";
import { Button } from "@/components/ui/button";
import { Card, StatCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useBlackout } from "@/hooks/blackout-provider";
import { formatLongDate, greetingForHour } from "@/lib/dates";
import { formatDuration, formatKg } from "@/lib/utils";
import {
  createSessionFromWorkout,
  currentStreak,
  lastHistoryEntry,
  sessionSetCounts,
  trainedToday,
  weeklyStats,
  workoutForToday,
} from "@/lib/workout";
import { Flame, Play, Timer, Trophy } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

export function DashboardView() {
  const { workouts, history, session, profile, setSession } = useBlackout();
  const router = useRouter();
  const now = useMemo(() => new Date(), []);
  const greeting = greetingForHour(now.getHours());
  const todayWorkout = workoutForToday(workouts, now);
  const shinDay = now.getDay() === 4 && Boolean(todayWorkout?.weekdays.includes(4));
  const week = weeklyStats(history, now);
  const streak = currentStreak(history, now);
  const last = lastHistoryEntry(history);
  const didTrain = trainedToday(history, now);

  function startWorkout() {
    if (!todayWorkout) {
      router.push("/treinos");
      return;
    }
    if (session && session.workoutId === todayWorkout.id) {
      router.push("/treino");
      return;
    }
    setSession(createSessionFromWorkout(todayWorkout, history));
    router.push("/treino");
  }

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <p className="text-[11px] font-display uppercase tracking-[0.28em] text-muted">
          {greeting}
          {profile.displayName ? `, ${profile.displayName}` : ""}
        </p>
        <div className="flex items-end justify-between gap-4">
          <h1 aria-label="BLACKOUT" className="font-brand text-5xl leading-none tracking-tight sm:text-6xl">
            BLACK<span className="text-accent">OUT</span>
          </h1>
          {didTrain ? (
            <span className="rounded-full bg-accent/15 px-3 py-1 text-[10px] font-display uppercase tracking-[0.18em] text-accent">
              Treino feito
            </span>
          ) : null}
        </div>
        <p className="text-sm text-muted">{formatLongDate(now)}</p>
      </header>

      {session ? (
        <Card className="flex items-center justify-between gap-3 border-accent/30 bg-accent/10">
          <div>
            <p className="text-[11px] font-display uppercase tracking-[0.2em] text-accent">Em andamento</p>
            <p className="mt-1 font-display text-xl">{session.workoutName}</p>
            <p className="mt-1 text-xs text-muted">
              {sessionSetCounts(session.exercises).completedSets}/
              {sessionSetCounts(session.exercises).totalSets} séries
            </p>
          </div>
          <Button onClick={() => router.push("/treino")}>Continuar</Button>
        </Card>
      ) : null}

      {todayWorkout ? (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-[28px] border border-line bg-surface"
        >
          <div className="flex items-stretch">
            <div className="w-1.5 bg-accent" />
            <div className="flex-1 p-5">
              <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">
                {shinDay ? "Fortalecimento da canela" : "Treino do dia"}
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight">{todayWorkout.name}</h2>
              <p className="mt-2 text-sm text-muted">
                {todayWorkout.description || todayWorkout.muscleGroups.join(" · ") || "Divisão personalizada"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {todayWorkout.exercises.length}{" "}
                {todayWorkout.exercises.length === 1 ? "exercício" : "exercícios"}
              </p>
              <Button className="mt-5 w-full" size="xl" onClick={startWorkout}>
                <Play size={16} fill="currentColor" />
                Iniciar treino
              </Button>
            </div>
          </div>
          {todayWorkout.exercises[0] ? (
            <div className="border-t border-line p-4">
              <ExerciseGif
                path={todayWorkout.exercises[0].gifPath}
                name={todayWorkout.exercises[0].name}
                compact
                className="mx-auto h-44 w-full max-w-[220px] rounded-[20px]"
              />
            </div>
          ) : null}
        </motion.section>
      ) : (
        <EmptyState
          icon={<Trophy size={28} />}
          title={workouts.length === 0 ? "Monte seu primeiro treino" : "Nenhum treino hoje"}
          description={
            workouts.length === 0
              ? "Cadastre sua divisão, associe os GIFs reais e comece a registrar cada série."
              : "Programe um treino para hoje ou escolha uma divisão na área de treinos."
          }
          action={
            <Button onClick={() => router.push(workouts.length === 0 ? "/treinos/novo" : "/treinos")}>
              {workouts.length === 0 ? "Criar treino" : "Ver treinos"}
            </Button>
          }
        />
      )}

      <section className="grid grid-cols-2 gap-3">
        <StatCard label="Na semana" value={week.count} hint="treinos concluídos" />
        <StatCard
          label="Sequência"
          value={streak}
          hint={streak === 1 ? "dia seguido" : "dias seguidos"}
        />
        <StatCard label="Tempo" value={formatDuration(week.durationMs).replace(/ \d+s$/, "")} hint="nesta semana" />
        <StatCard
          label="Volume"
          value={week.volume ? formatKg(week.volume).replace(" kg", "") : "0"}
          hint="kg levantados"
        />
      </section>

      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">Evolução</h2>
          <Link href="/evolucao" className="text-[11px] font-display uppercase tracking-[0.18em] text-accent">
            Ver área
          </Link>
        </div>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            Sem registros ainda. Finalize o primeiro treino para ver cargas, volume e frequência.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 text-sm">
            <p className="flex items-center gap-2 text-muted">
              <Flame size={16} className="text-accent" />
              {streak > 0 ? `Você está em uma sequência de ${streak} dia(s).` : "Quebre o gelo hoje e reinicie a sequência."}
            </p>
            <p className="flex items-center gap-2 text-muted">
              <Timer size={16} className="text-accent" />
              {week.count} treino(s) e {formatDuration(week.durationMs)} nesta semana.
            </p>
          </div>
        )}
      </Card>

      {last ? (
        <Link href={`/historico/${last.id}`} className="block">
          <Card className="transition hover:border-white/15">
            <p className="text-[11px] font-display uppercase tracking-[0.22em] text-muted">Último treino</p>
            <h2 className="mt-2 font-display text-2xl">{last.workoutName}</h2>
            <p className="mt-2 text-sm text-muted">
              {new Date(last.finishedAt).toLocaleDateString("pt-BR")} · {formatDuration(last.durationMs)} ·{" "}
              {formatKg(last.totalVolume)}
            </p>
          </Card>
        </Link>
      ) : null}
    </div>
  );
}
