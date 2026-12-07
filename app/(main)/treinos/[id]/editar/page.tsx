import { WorkoutForm } from "@/components/workout/workout-form";

export default async function EditarTreinoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <WorkoutForm workoutId={id} />;
}
