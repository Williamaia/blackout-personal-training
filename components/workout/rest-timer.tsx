"use client";

import { Button } from "@/components/ui/button";
import { cn, formatClock } from "@/lib/utils";
import { resolveRest } from "@/lib/workout";
import type { RestTimer as RestTimerState } from "@/types";
import { Pause, Play, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function RestTimer({
  rest,
  onChange,
  onFinished,
}: {
  rest: RestTimerState;
  onChange: (rest: RestTimerState | null) => void;
  onFinished?: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!rest.running) return;
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [rest.running, rest.endsAt]);

  const resolved = resolveRest(rest, now);
  const remaining = resolved?.remainingMs ?? 0;
  const total = Math.max(1, rest.durationSeconds * 1000);
  const progress = 1 - remaining / total;

  const finishedRef = useRef(false);
  useEffect(() => {
    if (remaining > 0) finishedRef.current = false;
    if (!rest.running || remaining > 0 || finishedRef.current) return;
    finishedRef.current = true;
    onChange({ ...rest, running: false, remainingMs: 0, endsAt: null });
    onFinished?.();
  }, [remaining, rest, onChange, onFinished]);

  function pause() {
    onChange({
      ...rest,
      running: false,
      remainingMs: remaining,
      endsAt: null,
    });
  }

  function resume() {
    if (remaining <= 0) return;
    onChange({
      ...rest,
      running: true,
      remainingMs: remaining,
      endsAt: Date.now() + remaining,
    });
  }

  function addSeconds(seconds: number) {
    const next = remaining + seconds * 1000;
    onChange({
      ...rest,
      remainingMs: next,
      endsAt: rest.running ? Date.now() + next : null,
    });
  }

  return (
    <div className="rounded-[28px] border border-accent/30 bg-accent/10 p-4">
      <p className="text-center text-[11px] font-display uppercase tracking-[0.24em] text-accent">
        Descanso
      </p>
      <div className="relative mx-auto mt-3 grid h-36 w-36 place-items-center">
        <svg viewBox="0 0 144 144" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="72" cy="72" r="64" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
          <circle
            cx="72"
            cy="72"
            r="64"
            fill="none"
            stroke="#E32636"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 64}`}
            strokeDashoffset={`${(1 - progress) * 2 * Math.PI * 64}`}
          />
        </svg>
        <button
          type="button"
          onClick={rest.running ? pause : resume}
          disabled={!rest.running && remaining === 0}
          className={cn(
            "relative z-10 flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full transition active:scale-[0.98]",
            rest.running
              ? "bg-surface-2 text-white"
              : "bg-accent text-white shadow-[0_10px_30px_rgba(227,38,54,0.28)]",
          )}
          aria-label={rest.running ? "Pausar descanso" : "Iniciar descanso"}
        >
          {rest.running ? <Pause size={26} /> : <Play size={26} className="ml-0.5" />}
          <span className="mt-0.5 font-display text-[10px] uppercase tracking-[0.16em]">
            {rest.running ? "Pausar" : "Play"}
          </span>
        </button>
      </div>
      <p className="mt-2 text-center font-brand text-4xl tabular-nums tracking-tight">
        {formatClock(remaining)}
      </p>
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <Button variant="outline" onClick={() => addSeconds(15)}>
          +15s
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onChange(null)} aria-label="Encerrar descanso">
          <SkipForward size={16} />
        </Button>
      </div>
    </div>
  );
}
