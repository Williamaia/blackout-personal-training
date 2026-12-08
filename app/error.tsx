"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">Falha</p>
      <h1 className="mt-2 font-display text-4xl">Algo saiu do ritmo.</h1>
      <p className="mt-3 text-sm text-muted">
        Recarregue esta tela. Os dados da conta ficam no servidor; o treino em andamento neste aparelho não é apagado.
      </p>
      <Button className="mt-6" onClick={reset}>
        Tentar de novo
      </Button>
    </div>
  );
}
