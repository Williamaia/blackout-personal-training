import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-start gap-4 rounded-[28px] border border-dashed border-white/10 bg-surface/60 px-5 py-8",
        className,
      )}
    >
      {icon ? <div className="text-accent">{icon}</div> : null}
      <div className="space-y-2">
        <h2 className="font-display text-2xl tracking-tight text-white">{title}</h2>
        <p className="max-w-sm text-sm leading-6 text-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
