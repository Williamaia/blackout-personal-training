import { SessionGate } from "@/components/workout/session-view";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Treino em andamento" };

export default function TreinoAtivoPage() {
  return <SessionGate />;
}
