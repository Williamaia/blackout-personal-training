"use client";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { ScreenSkeleton } from "@/components/ui/skeleton";
import { useBlackout } from "@/hooks/blackout-provider";
import { Suspense } from "react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { ready } = useBlackout();

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          {ready ? children : <ScreenSkeleton />}
        </main>
        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>
      </div>
    </div>
  );
}
