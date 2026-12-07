"use client";

import { cn } from "@/lib/utils";
import { encodeAssetPath } from "@/lib/utils";
import { useState } from "react";

export function ExerciseGif({
  path,
  name,
  className,
  compact = false,
}: {
  path?: string | null;
  name: string;
  className?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showPlaceholder = !path || failed;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[24px] bg-[#d9d9d9]",
        compact ? "aspect-square" : "aspect-[4/3]",
        className,
      )}
    >
      {showPlaceholder ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-2 px-4 text-center">
          <span className="font-brand text-3xl text-accent/80">B</span>
          <p className="mt-2 text-[11px] font-display uppercase tracking-[0.18em] text-muted">
            Demonstração não disponível
          </p>
        </div>
      ) : (
        <>
          {!loaded ? <div className="absolute inset-0 animate-pulse bg-neutral-300" /> : null}
          {/* GIFs stay as img so the animation is not optimized away. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={encodeAssetPath(path)}
            alt={`Demonstração do exercício ${name}`}
            className={cn(
              "h-full w-full object-contain transition-opacity duration-300",
              loaded ? "opacity-100" : "opacity-0",
            )}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </>
      )}
    </div>
  );
}
