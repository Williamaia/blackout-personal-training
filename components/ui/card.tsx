import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-line bg-surface p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
        className,
      )}
      {...props}
    />
  );
}

export function StatCard({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  className?: string;
}) {
  return (
    <Card className={cn("flex min-h-[108px] flex-col justify-between", className)}>
      <p className="text-[11px] font-display uppercase tracking-[0.22em] text-muted">{label}</p>
      <div>
        <p className="font-brand text-3xl leading-none tracking-tight text-white">{value}</p>
        {hint ? <p className="mt-2 text-xs text-muted">{hint}</p> : null}
      </div>
    </Card>
  );
}
