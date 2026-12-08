# Proposal: Play no descanso e memória de carga/reps

## Why

O cronômetro de descanso hoje dispara sozinho no check e os controles são ícones pequenos — na academia não parece um Play de verdade. As séries sempre abrem em 0 kg / reps da ficha, então o usuário redigita a carga toda vez em vez de só aumentar quando estiver pronto.

## What Changes

- Depois de marcar a série, o card de descanso aparece **parado**, com um **botão Play grande** no relógio. Play inicia a contagem; Pause pausa; +15s e encerrar continuam.
- Se **Iniciar descanso ao concluir série** estiver ligado, o card ainda aparece sozinho; o countdown só corre depois do Play (o toggle deixa de auto-rodar o relógio).
- Ao iniciar um treino, reps e carga de cada série vêm da **última execução concluída** daquele exercício (histórico), não de 0 kg.
- Dentro da sessão, o valor digitado numa série preenche as séries seguintes ainda vazias do mesmo exercício.
- Ao finalizar, a ficha grava a última carga/reps realizadas. Não há incremento automático: o número só sobe se o usuário editar.

Sem **BREAKING**. `intelligent-workout-timers` (overtime, duração, tela apagada) continua de fora.

## Capabilities

### New Capabilities

- (nenhuma)

### Modified Capabilities

- `rest-timer`: descanso inicia no Play, não no check; Play/Pause visíveis.
- `live-session`: pré-preencher reps e carga com a última série feita; copiar para as próximas séries da sessão.
- `workout-prescription`: persistir última carga e reps realizadas no exercício da ficha.

## Impact

- UI: `rest-timer.tsx`, `session-view.tsx`.
- Lógica: `lib/workout.ts` (criar sessão, last load), `finishSession` / persistência da ficha.
- Dados: `workout_exercises.weight_kg` e `reps` (ou campo de última execução) no Supabase; histórico já existente como fonte.
- Identidade visual, GIFs, auth e `intelligent-workout-timers`: sem mudança.
