import { WorkoutDetail } from "@/components/workout/workout-detail";

export default async function TreinoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <WorkoutDetail id={id} />;
}
