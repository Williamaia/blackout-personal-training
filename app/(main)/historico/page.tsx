import { HistoryList } from "@/components/history/history-list";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Histórico" };

export default function HistoricoPage() {
  return <HistoryList />;
}
