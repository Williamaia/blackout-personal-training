"use client";

import { isNavActive, navItems } from "@/components/layout/bottom-nav";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-surface/50 px-5 py-8 lg:flex">
      <Link href="/" className="px-2">
        <p className="font-brand text-3xl tracking-tight">BLACKOUT</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-muted">
          Train hard. Track everything.
        </p>
      </Link>
      <nav className="mt-10 grid gap-1" aria-label="Navegação principal">
        {navItems.map((item) => {
          const active = isNavActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-display uppercase tracking-[0.16em] transition",
                active ? "bg-accent text-white" : "text-muted hover:bg-white/5 hover:text-white",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-3xl border border-line bg-bg p-4">
        <p className="text-[11px] font-display uppercase tracking-[0.2em] text-accent">Disciplina</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Cada série conta. Cada carga fica registrada.
        </p>
      </div>
    </aside>
  );
}
