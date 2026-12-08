"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/sheet";
import { Field, Input, Textarea } from "@/components/ui/input";
import { useBlackout } from "@/hooks/blackout-provider";
import { catalogTotal, muscleGroups } from "@/lib/catalog";
import { exportData, importDataFile } from "@/lib/storage";
import { useRef, useState } from "react";

export function ProfileView() {
  const {
    profile,
    patchProfile,
    workouts,
    history,
    metrics,
    importAll,
    resetAll,
    persistError,
    seedVersion,
    user,
    signOut,
  } = useBlackout();
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const bmi =
    profile.weightKg && profile.heightCm
      ? profile.weightKg / Math.pow(profile.heightCm / 100, 2)
      : null;

  async function onImport(file?: File) {
    if (!file) return;
    try {
      const data = await importDataFile(file);
      importAll(data);
      setMessage("Backup importado.");
    } catch {
      setMessage("Não foi possível ler esse arquivo.");
    }
  }

  return (
    <div className="space-y-5">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-display uppercase tracking-[0.22em] text-accent">
            {user?.email ?? "Conta"}
          </p>
          <h1 className="font-display text-4xl tracking-tight">Perfil</h1>
        </div>
        {user?.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt=""
            className="h-14 w-14 rounded-full border border-line object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface-2 font-display text-lg text-muted">
            {(profile.displayName || user?.email || "B").slice(0, 1).toUpperCase()}
          </div>
        )}
      </header>

      <Card className="space-y-4">
        <Field label="Nome">
          <Input
            value={profile.displayName}
            onChange={(event) => patchProfile({ displayName: event.target.value })}
            placeholder="Como o app te cumprimenta"
          />
        </Field>
        <Field label="Objetivo">
          <Textarea
            value={profile.goal}
            onChange={(event) => patchProfile({ goal: event.target.value })}
            placeholder="Hipertrofia, força, consistência..."
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Peso atual (kg)">
            <Input
              inputMode="decimal"
              value={profile.weightKg ?? ""}
              onChange={(event) =>
                patchProfile({
                  weightKg: event.target.value === "" ? null : Number(event.target.value),
                })
              }
            />
          </Field>
          <Field label="Altura (cm)">
            <Input
              inputMode="numeric"
              value={profile.heightCm ?? ""}
              onChange={(event) =>
                patchProfile({
                  heightCm: event.target.value === "" ? null : Number(event.target.value),
                })
              }
            />
          </Field>
        </div>
        {bmi ? <p className="text-sm text-muted">IMC estimado: {bmi.toFixed(1)}</p> : null}
      </Card>

      <Card className="space-y-4">
        <h2 className="font-display text-xl">Treino</h2>
        <Field label="Descanso padrão (segundos)" hint="Usado ao adicionar exercícios novos.">
          <Input
            inputMode="numeric"
            value={profile.defaultRestSeconds}
            onChange={(event) =>
              patchProfile({ defaultRestSeconds: Math.max(0, Number(event.target.value) || 0) })
            }
          />
        </Field>
        <Toggle
          label="Mostrar descanso ao concluir série"
          checked={profile.autoStartRest}
          onChange={(autoStartRest) => patchProfile({ autoStartRest })}
        />
        <Toggle
          label="Som ao fim do descanso"
          checked={profile.restSound}
          onChange={(restSound) => patchProfile({ restSound })}
        />
      </Card>

      <Card className="space-y-4">
        <h2 className="font-display text-xl">Aparência</h2>
        <Toggle
          label="Reduzir animações"
          checked={profile.reduceMotion}
          onChange={(reduceMotion) => patchProfile({ reduceMotion })}
        />
        <p className="text-sm text-muted">
          Paleta fixa BLACKOUT: preto, branco e vermelho Corinthians. O app permanece em tema escuro.
        </p>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-display text-xl">Conta</h2>
        <p className="text-sm text-muted">
          {user?.email}
          {user?.provider ? ` · ${user.provider}` : ""}
        </p>
        <Button variant="outline" className="w-full" onClick={() => void signOut()}>
          Sair
        </Button>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-display text-xl">Dados desta conta</h2>
        <p className="text-sm text-muted">
          {workouts.length} {workouts.length === 1 ? "treino" : "treinos"} · {history.length}{" "}
          {history.length === 1 ? "registro" : "registros"} · {metrics.length}{" "}
          {metrics.length === 1 ? "medida" : "medidas"} · {catalogTotal} GIFs locais em {muscleGroups.length} grupos.
        </p>
        {persistError ? <p className="text-sm text-accent">{persistError}</p> : null}
        {message ? <p className="text-sm text-white">{message}</p> : null}
        <Button
          variant="outline"
          className="w-full"
          onClick={() =>
            exportData({
              workouts,
              history,
              session: null,
              profile,
              metrics,
              seedVersion,
            })
          }
        >
          Exportar backup
        </Button>
        <Button variant="secondary" className="w-full" onClick={() => fileRef.current?.click()}>
          Importar backup
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(event) => onImport(event.target.files?.[0])}
        />
        <Button variant="danger" className="w-full" onClick={() => setConfirmReset(true)}>
          Apagar todos os dados
        </Button>
      </Card>

      <ConfirmDialog
        open={confirmReset}
        title="Apagar tudo?"
        description="Treinos, histórico e medidas desta conta serão apagados no servidor. Os GIFs da pasta Exercicios permanecem."
        confirmLabel="Apagar"
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAll();
          setConfirmReset(false);
          setMessage("Dados da conta apagados.");
        }}
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 text-left"
    >
      <span className="text-sm text-white">{label}</span>
      <span className={checked ? "h-7 w-12 rounded-full bg-accent p-1" : "h-7 w-12 rounded-full bg-surface-3 p-1"}>
        <span className={checked ? "ml-5 block h-5 w-5 rounded-full bg-white" : "block h-5 w-5 rounded-full bg-muted"} />
      </span>
    </button>
  );
}
