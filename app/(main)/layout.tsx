import { AppShell } from "@/components/layout/app-shell";
import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
