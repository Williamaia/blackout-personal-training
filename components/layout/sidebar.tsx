"use client";

import { isNavActive, navItems } from "@/components/layout/bottom-nav";
import { useBlackout } from "@/hooks/blackout-provider";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const { user, profile, signOut } = useBlackout();
  const initial = (profile.displayName || user?.email || "B").slice(0, 1).toUpperCase();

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
        <div className="flex items-center gap-3">
          {user?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt=""
              className="h-10 w-10 rounded-full border border-line object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 text-sm font-display text-muted">
              {initial}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm text-white">{profile.displayName || "BLACKOUT"}</p>
            <p className="truncate text-[11px] text-muted">{user?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="mt-3 w-full rounded-2xl border border-line px-3 py-2 text-[11px] font-display uppercase tracking-[0.18em] text-muted hover:text-white"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}
