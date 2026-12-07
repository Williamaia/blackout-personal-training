import { WorkoutList } from "@/components/workout/workout-list";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Treinos" };

export default function TreinosPage() {
  return <WorkoutList />;
}
