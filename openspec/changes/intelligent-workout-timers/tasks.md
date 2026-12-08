# Tasks

## 1. Modelo e persistência

- [ ] 1.1 Estender `WorkoutExercise` com `executionType` (`repetitions` | `duration`) e `durationSeconds` (alvo da série quando duration). Default `repetitions` na leitura de dados antigos.
- [ ] 1.2 Estender `SetLog` / `SessionExercise` com campos de duração realizada e timestamps do timer de exercício.
- [ ] 1.3 Substituir `RestTimer` por modelo com `plannedEndsAt` persistido; mapear sessão legada `endsAt` → `plannedEndsAt` na hidratação.
- [ ] 1.4 Garantir que `saveData` grave a sessão completa e que a hidratação recalcule restante/overtime sem regravar um zero falso.

## 2. Registro de séries (bug do check)

- [ ] 2.1 Introduzir `setLooksPerformed` / `settlePerformedSets` e usar em volume, contagem e `finishSession`.
- [ ] 2.2 Ao editar carga > 0 (ou duração concluída), marcar a série como realizada sem exigir o check.
- [ ] 2.3 Manter o check para 0 kg, para iniciar descanso e para desfazer.
- [ ] 2.4 Atualizar o texto de finalizar: séries preenchidas entram no histórico.
- [ ] 2.5 Verificar no browser: preencher Hack 4×10×40 sem check, finalizar, histórico com volume 1600 kg e 4/4 nesse exercício.

## 3. Cronômetro de descanso

- [ ] 3.1 Não zerar `plannedEndsAt` ao cruzar 00:00; continuar o relógio em overtime.
- [ ] 3.2 UI: TEMPO RESTANTE + barra; após o fim: DESCANSO FINALIZADO, vermelho, pisca suave, `+MM:SS`.
- [ ] 3.3 Pausar, retomar, +15s (empurra `plannedEndsAt`) e encerrar antecipadamente (`dismissedAt`).
- [ ] 3.4 Recalcular em `visibilitychange` / reload; o tick só redesenha.
- [ ] 3.5 Som no instante do zero se `restSound`, sem impedir o overtime visual.

## 4. Exercícios por duração

- [ ] 4.1 Formulário: escolher tipo; se duration, campo duração (s) no lugar de reps; séries, descanso e notas permanecem.
- [ ] 4.2 Sessão: botão iniciar série abre countdown independente do descanso.
- [ ] 4.3 Pausar, retomar, reiniciar, finalizar antes; ao zero, alerta + som e overtime se continuar.
- [ ] 4.4 Ao concluir a série (tempo, overtime confirmado ou encerrar), iniciar o descanso do exercício.
- [ ] 4.5 Histórico e evolução registram segundos realizados; volume em kg permanece 0 se não houver carga.

## 5. Seeds, regressão e validação

- [ ] 5.1 Seeds A–E continuam `repetitions` com os `restSeconds` atuais.
- [ ] 5.2 Teste real: treino com Hack (reps) e uma prancha (duration); apagar a tela no descanso e conferir overtime.
- [ ] 5.3 Confirmar identidade visual (preto / branco / #E32636) e que GIFs A–E seguem no lugar.
- [ ] 5.4 `npx @fission-ai/openspec validate intelligent-workout-timers` e atualizar specs se o comportamento real divergir.
