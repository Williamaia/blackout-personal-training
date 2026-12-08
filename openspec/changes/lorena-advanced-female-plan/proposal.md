# Proposal: Plano avançado feminino da Lorena

## Why

A Lorena já tem conta isolada, mas a ficha está vazia. O programa dela é outro: **TREINO AVANÇADO FEMININO — 30 DIAS**, com 5 dias A–E e 39 exercícios. Sem cadastro no `user_id` dela, ela não consegue treinar no BLACKOUT. A ficha do William não pode ser copiada nem compartilhada.

## What Changes

- Persistir no Postgres, só no perfil da Lorena (`lorenamarcondes0710@gmail.com`), as cinco fichas A–E do plano, com séries, reps/tempo, notas técnicas e GIF do catálogo quando houver correspondência exata.
- Guardar no próprio plano (descrição das fichas) a divisão semanal completa (inclui sábado cardio/mobilidade e domingo descanso ativo), a progressão de 4 semanas e as orientações gerais.
- Operação **idempotente**: reexecutar não duplica treinos nem exercícios.
- Não criar segunda conta. Variantes `lorana…` e `lorne…` no pedido são typo; a conta real é `lorenamarcondes0710@gmail.com`.
- Não gravar nada no William. Não tornar o plano público.
- Sem tela paralela: a lista, o detalhe, a sessão ao vivo e o histórico atuais exibem o plano.
- Sem mock. Sem inventar cargas do histórico.

## Capabilities

### New Capabilities

- `user-assigned-plans`: atribuir um plano nomeado a um único e-mail allowlisted, persistido no `user_id` real, isolado por RLS, idempotente, sem seed global.

### Modified Capabilities

- `workout-prescription`: a ficha MAY usar `notes` para execução técnica e `reps` para faixas de repetição **ou** tempo (ex.: `30–40s`); o GIF MUST vir do catálogo existente ou ficar vazio se não houver match fiel.

## Impact

- Seed/import admin (`scripts/import-workouts.mjs` ou SQL idempotente) apontando só ao perfil da Lorena.
- Tabelas `workouts` e `workout_exercises` com `user_id` dela; catálogo `data/exercises.json` / `public/Exercicios` só para GIF.
- UI existente (`/treinos`, detalhe, `/treino`, histórico). Sem change `intelligent-workout-timers`. Sem mexer na ficha A–E do William.
- Fonte da prescrição: tabelas deste pedido (a imagem citada não veio anexada nesta conversa).
