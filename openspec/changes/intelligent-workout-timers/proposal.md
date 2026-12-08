# Proposal: Cronômetros inteligentes e registro fiel das séries

## Why

O modo treino já tem descanso por exercício e um cronômetro com `endsAt`, mas o comportamento real não cobre o uso na academia.

### Background
O BLACKOUT é um PWA pessoal. Treinos, sessão ativa e histórico ficam no LocalStorage. Cada exercício da ficha já tem `restSeconds`. O descanso inicia ao marcar a série, usa timestamp `endsAt` e permite pausar, +15s e encerrar.

### Problem Statement
1. O cronômetro **para em 00:00**. Não mostra atraso. O alerta de “descansou demais” não existe.
2. Não há exercícios **por duração** (prancha, isometria). Tudo é reps × carga.
3. Se a tela apaga ou o app vai para segundo plano, o tick visual pode atrasar; ao zerar, o estado grava `endsAt: null` e o overtime se perde. `formatClock` corta valores negativos.
4. Preencher reps e carga **não conta** a série. Só o check. O Treino A de 07/12 (48 min, Hack 4×10×40 kg) ficou 0/21 e 0 kg no histórico.

### Alternatives Considered
- Só documentar o check e treinar o usuário: rejeitado; o registro precisa refletir o que foi preenchido.
- Usar só `setInterval` como fonte da verdade: rejeitado; o navegador suspende timers em background.
- Backend para relógio: fora de escopo; o app continua local.

## What Changes

- Descanso continua **por exercício**, com visual de TEMPO RESTANTE e, após o fim, DESCANSO FINALIZADO + overtime piscante em vermelho até a próxima série ou encerrar.
- Cronômetro de descanso e cronômetro de exercício (duração) são **independentes**.
- Novo `executionType`: `repetitions` | `duration`.
- Relógio baseado em timestamps, persistido, recalculado ao voltar ao app. O tick só redesenha.
- Séries com carga e reps preenchidos entram no histórico ao finalizar, mesmo sem check. Check continua para descanso e para trabalho com 0 kg.
- OpenSpec vira fluxo obrigatório via regra do Cursor; esta change não altera a identidade visual.

### New Resources Added
- Tipo de execução na prescrição e na sessão.
- Estado de timer de exercício (duração) na sessão ativa.
- Estados visuais de overtime no descanso.

### New Capabilities (resumo)
- Exercícios por duração com countdown, pausa, reinício, som e overtime.
- Descanso que não para no zero e mostra atraso.

## Capabilities

### New Capabilities
- `duration-exercise-timer`: countdown da série isométrica/por tempo, independente do descanso.

### Modified Capabilities
- `rest-timer`: overtime, visual, não parar em zero, alerta até próxima série ou encerrar.
- `live-session`: contar série preenchida sem depender só do check; iniciar descanso ao concluir de fato.
- `local-persistence`: persistir e recalcular timers por timestamp após background, reload e tela apagada.
- `workout-prescription`: `executionType`, duração alvo da série, UI de cadastro.

## Impact

- Tipos: `WorkoutExercise`, `SetLog`, `SessionExercise`, `RestTimer`, `ActiveSession`.
- UI: `rest-timer.tsx`, `session-view.tsx`, `workout-form.tsx`, histórico.
- Persistência: `blackout:data:v1` (migração compatível; dados antigos continuam válidos).
- GIFs, catálogo, identidade visual e backend: sem mudança.
- Código ainda não implementado de propósito; aguarda aprovação.
