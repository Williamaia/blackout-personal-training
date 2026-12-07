import { WorkoutForm } from "@/components/workout/workout-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Novo treino" };

export default function NovoTreinoPage() {
  return <WorkoutForm />;
}
