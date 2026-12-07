import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger" | "accent";
type Size = "sm" | "md" | "lg" | "xl" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover active:scale-[0.98] shadow-[0_10px_30px_rgba(227,38,54,0.28)]",
  accent: "bg-accent text-white hover:bg-accent-hover",
  secondary: "bg-surface-2 text-white hover:bg-surface-3",
  ghost: "bg-transparent text-white hover:bg-white/5",
  outline: "bg-transparent text-white border border-line hover:border-white/20 hover:bg-white/5",
  danger: "bg-accent/15 text-accent hover:bg-accent/25",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-xs tracking-[0.16em]",
  md: "h-11 px-4 text-sm tracking-[0.14em]",
  lg: "h-12 px-5 text-sm tracking-[0.18em]",
  xl: "h-14 px-6 text-sm tracking-[0.22em]",
  icon: "h-11 w-11 px-0",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-display font-semibold uppercase transition disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
