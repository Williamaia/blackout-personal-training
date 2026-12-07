"use client";

import { Button } from "@/components/ui/button";
import { formatClock } from "@/lib/utils";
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
      <div className="relative mx-auto mt-2 grid h-28 w-28 place-items-center">
        <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="56" cy="56" r="50" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="56"
            cy="56"
            r="50"
            fill="none"
            stroke="#E32636"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 50}`}
            strokeDashoffset={`${(1 - progress) * 2 * Math.PI * 50}`}
          />
        </svg>
        <p className="font-brand text-3xl tabular-nums tracking-tight">{formatClock(remaining)}</p>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {rest.running ? (
          <Button variant="secondary" size="icon" onClick={pause} aria-label="Pausar descanso">
            <Pause size={16} />
          </Button>
        ) : (
          <Button variant="secondary" size="icon" onClick={resume} aria-label="Retomar descanso" disabled={remaining === 0}>
            <Play size={16} />
          </Button>
        )}
        <Button variant="outline" className="col-span-2" onClick={() => addSeconds(15)}>
          +15s
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onChange(null)} aria-label="Encerrar descanso">
          <SkipForward size={16} />
        </Button>
      </div>
    </div>
  );
}
