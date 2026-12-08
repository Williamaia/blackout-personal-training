# Design: Play no descanso e memória de carga

## Context

Ver proposal.md. Hoje `createRestTimer` já nasce com `running: true`. O Play existe só como ícone 40px quando pausado. `createSessionFromWorkout` copia `weightKg` e `parseReps(reps)` da ficha — em geral 0 kg. Histórico já guarda cada série concluída. `intelligent-workout-timers` não entra.

## Goals / Non-Goals

**Goals:**

- Card de descanso após o check, relógio parado, Play grande no centro do disco.
- Prefill de sessão a partir do último set concluído; write-back só de `weight_kg` na ficha.
- Copiar carga/reps para séries seguintes incompletas na mesma sessão.

**Non-Goals:**

- Overtime, timer de prancha, tick em background (`intelligent-workout-timers`).
- Incremento automático de carga (2,5 kg etc.).
- Sobrescrever o texto-alvo de reps (`8-12`).
- Nova tabela; usa histórico + `workout_exercises.weight_kg`.

## Decisions

### Decision: Check mostra o card; Play dispara o relógio

`createRestTimer` passa a `running: false`, `endsAt: null`, `remainingMs` = duração. Play chama o `resume` atual. Pause continua igual.

Alternativa rejeitada: auto-start + Play só para retomar — o pedido foi um Play de verdade para começar o descanso.

`autoStartRest` continua sendo “mostrar o card ao concluir série”. Se desligado, o check não abre descanso (igual hoje).

### Decision: Play no centro do relógio

O botão Play/Pause ocupa o miolo do círculo (ícone + rótulo Play/Pausar). Relógio acima ou abaixo do ícone, ainda em Archivo Black. +15s e encerrar na fileira de baixo.

### Decision: Prefill pelo último set concluído do histórico

Ao montar a sessão, para cada exercício:

1. achar no histórico (mais recente) um set `completed` com o mesmo `workoutExerciseId`;
2. senão, mesmo `catalogId`;
3. senão, prescrição da ficha.

Esse par `(reps, weightKg)` preenche **todas** as séries daquele exercício. `targetReps` segue o texto da ficha.

### Decision: Write-back só da carga

No `finishSession` / persistência da ficha, `weightKg` do exercício vira a carga da última série concluída. `reps` da ficha (string) não muda. Próxima sessão pega reps numéricas do histórico de novo.

Alternativa rejeitada: gravar `10` no campo `reps` e perder o alvo `8-12`.

### Decision: Copiar para frente na sessão

`updateSet` em reps/carga aplica o valor nas séries com `setNumber` maior e `completed === false`. Série já checkada não muda.

## Risks / Trade-offs

- [Check sem Play] o usuário esquece de tocar Play → o card parado deixa o tempo visível; não some sozinho.
- [Histórico de outro treino com o mesmo catalogId] pode herdar carga de uma ficha diferente → priorizar `workoutExerciseId`.
- [Carga 0 concluída] write-back zera a ficha → só atualizar se a série concluída tiver `weightKg > 0` ou reps > 0.

## Migration Plan

Sem migration SQL. Hidratação atual de `RestTimer` aceita `running: false`. Rollback = reverter UI e voltar `running: true` no create.

## Open Questions

Nenhuma que altere spec ou tasks.
