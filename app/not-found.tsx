import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">404</p>
      <h1 className="mt-2 font-display text-4xl">Fora da grade.</h1>
      <p className="mt-3 text-sm text-muted">Essa rota não existe no BLACKOUT.</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-2xl bg-accent px-5 font-display text-sm uppercase tracking-[0.18em]"
      >
        Voltar ao início
      </Link>
    </div>
  );
}
