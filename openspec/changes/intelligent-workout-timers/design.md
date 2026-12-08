# Design: Cronômetros e registro de séries

## Context

Hoje o descanso vive em `ActiveSession.rest` (`running`, `durationSeconds`, `remainingMs`, `endsAt`). `resolveRest` calcula o restante por `endsAt - now`, mas ao chegar em zero o UI grava `running: false`, `remainingMs: 0`, `endsAt: null`. `formatClock` usa `Math.max(0, ...)`. A sessão inteira já persiste no LocalStorage. Volume usa só `set.completed`.

## Goals / Non-Goals

**Goals:**
- Relógio verdadeiro por timestamp, inclusive overtime.
- Dois timers independentes: exercício (duração) e descanso.
- Prescrição `repetitions` | `duration` sem quebrar fichas existentes.
- Histórico fiel ao que foi preenchido.
- Recalcular ao hidratar, visibilidade da página e `pageshow`.

**Non-Goals:**
- Servidor, sync entre aparelhos, Wear OS, Live Activities.
- Mudar paleta, tipografia ou navegação.
- Enviar os 963 GIFs.
- Reescrever o provider de persistência.

## Decisions

### Decision: `endsAt` continua sendo a fonte da verdade
O visual usa `now` só para pintar. Pause grava `remainingMs` e zera `endsAt`. Resume define `endsAt = now + remaining`. Overtime: `now > plannedEndsAt`; o planejado original MUST ser preservado (`plannedEndsAt` imutável após o start, salvo +15s que empurra o alvo).

Alternativa rejeitada: só `setInterval` decrementando `remainingMs`.

### Decision: preservar `plannedEndsAt` para overtime
Modelo de descanso:

```
RestTimer {
  running: boolean
  durationSeconds: number
  plannedEndsAt: number | null  // alvo do descanso (ajustável com +15s)
  pausedRemainingMs: number | null
  dismissedAt: number | null    // encerrar antecipadamente
}
```

OvertimeMs = max(0, now - plannedEndsAt) quando não dismissed e plannedEndsAt != null.
Restante = max(0, plannedEndsAt - now) se running.
Não clarear `plannedEndsAt` ao cruzar zero.

### Decision: timer de exercício na série, não no nível da sessão
`SetLog` ganha campos opcionais de duração (`targetDurationSeconds`, `startedAt`, `pausedMs`, `endedAt`). Só um timer de exercício ativo por vez. Descanso só começa quando a série de duração é concluída (tempo atingido, overtime ou finalizar antecipado).

### Decision: `executionType` com default `repetitions`
Fichas e seeds atuais não quebram. UI de duração mostra “Duração (s)” no lugar de reps. Histórico: duração realizada em segundos, inclusive excedente.

### Decision: série “realizada” sem check
Uma série conta se `completed` **ou** (`reps > 0` e `weightKg > 0`). Trabalho com 0 kg (canela, prancha) continua exigindo check, término do timer de duração, ou edição explícita de reps/duração. Ao finalizar, o sistema materializa `completed: true` nas séries realizadas para o histórico não depender de heurística depois.

Ao editar carga/reps de uma série de repetição, o sistema MAY marcar `completed` visualmente; o descanso MUST iniciar só no check ou ao concluir o timer de duração, para não disparar descanso a cada tecla.

### Decision: visibilidade e Page Lifecycle
Assinar `visibilitychange`, `pageshow` e hidratação. Recalcular a partir de `plannedEndsAt` / `startedAt`. Não somar ticks perdidos no estado persistido.

### Decision: som
Reutilizar `playRestEndSound` no fim do descanso e no fim da série por duração, se `restSound` (ou preferência equivalente) estiver ligado. Sem permissão, só o alerta visual.

## Risks / Trade-offs

- **Migração de `RestTimer` antigo:** sessões a meio com `endsAt` legado precisam de mapeamento (`plannedEndsAt = endsAt`).
- **Heurística peso > 0:** não cobre isometria 0 kg; coberta pelo timer de duração e pelo check.
- **Safari em background:** `endsAt` ainda está correto ao voltar; o som pode não tocar se a aba estava suspensa — o visual de overtime cobre o caso.
- **Dois timers na tela:** nunca renderizar os dois ao mesmo tempo; exercício ativo esconde descanso e vice-versa.
