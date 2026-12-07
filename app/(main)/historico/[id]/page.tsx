import { HistoryDetail } from "@/components/history/history-detail";

export default async function HistoricoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <HistoryDetail id={id} />;
}
