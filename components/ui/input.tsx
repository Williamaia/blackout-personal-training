import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldProps {
  label?: string;
  hint?: string;
  className?: string;
}

export function Field({
  label,
  hint,
  className,
  children,
}: FieldProps & { children: React.ReactNode }) {
  return (
    <label className={cn("grid gap-2", className)}>
      {label ? (
        <span className="text-[11px] font-display uppercase tracking-[0.22em] text-muted">
          {label}
        </span>
      ) : null}
      {children}
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-2xl border border-line bg-surface px-4 text-base text-white outline-none transition placeholder:text-muted/70 focus:border-accent/70",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-white outline-none transition placeholder:text-muted/70 focus:border-accent/70",
        className,
      )}
      {...props}
    />
  );
}
