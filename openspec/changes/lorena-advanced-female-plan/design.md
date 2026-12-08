# Design: Plano avançado feminino da Lorena

## Context

Ver proposal.md. Hoje cada ficha é um `workouts` + `workout_exercises` com `user_id` e RLS. Não existe tabela de “plano”. A lista `/treinos`, o detalhe, `/treino` e o histórico já cobrem execução, GIF, carga na série e conclusão. Catálogo em `data/exercises.json`. A Lorena já tem `profiles` em `lorenamarcondes0710@gmail.com`. O script `scripts/import-workouts.mjs` upserta fichas por e-mail allowlisted, com remap de id para UUID.

## Goals / Non-Goals

**Goals:**

- Cinco fichas estáveis no `user_id` da Lorena, idempotentes por UUID determinístico.
- 39 exercícios com séries, reps/tempo, notas técnicas e GIF fiel ou vazio.
- Divisão sáb/dom, progressão de 30 dias e orientações gerais na `description` das fichas (sem tela nova).
- Reexecutar atualiza o mesmo conjunto; William intacto.

**Non-Goals:**

- Nova entidade `plans` ou UI paralela.
- Timers de duração (`intelligent-workout-timers`).
- Inventar histórico/cargas já feitas.
- Segunda conta ou seed global.
- Copiar GIFs; criar pasta Abdômen no catálogo nesta change.

## Decisions

### Decision: Cinco `workouts`, sem tabela de plano

A–E viram cinco linhas. Nome visível: `A — Perna (Coxa)`, `B — Braço`, `C — Glúteo`, `D — Costas`, `E — Abdômen e Cintura`. `weekdays`: 1–5. Sábado (cardio 20–30 min) e domingo (descanso ativo) entram no bloco de descrição compartilhado, para não inflar os 39 exercícios.

Alternativa rejeitada: sétima/sexta ficha só de cardio — quebraria o critério de “cinco treinos” e 39 exercícios.

### Decision: UUID determinístico + upsert

Namespace `blackout:lorena-adv-30d:<slug>`. Mesmo algoritmo MD5→UUID do import atual. Upsert em `workouts` e replace dos `workout_exercises` daquela ficha. Reaplicar não duplica.

### Decision: Descrição compartilhada no plano

Cada ficha começa com o mesmo cabeçalho (nome do plano, sáb/dom, semanas 1–4, orientações gerais) e em seguida o foco do dia. Evita `preferences` novo e aparece no detalhe que ela já usa.

### Decision: Descanso padrão

Compostos 90s; isoladores 45s; isométricos de core 30s. Ela pode editar depois.

### Decision: GIF só com match fiel

Mapeamento previsto (pendentes ficam `gifPath` vazio e entram numa lista no PR):

| Dia | Exercício | Catálogo |
|---|---|---|
| A | Agachamento livre (barra) | `pernas__agachamento-barra` |
| A | Leg press 45° | `pernas__leg-press` |
| A | Cadeira extensora | `pernas__cadeira-extensora` |
| A | Stiff romeno | `pernas__stiff-com-barra` |
| A | Mesa flexora | `pernas__mesa-flexora` |
| A | Afundo búlgaro (halteres) | `pernas__agachamento-bulgaro-com-halteres` |
| A | Cadeira adutora | `pernas__maquina-de-aducao-de-quadril` |
| A | Cadeira abdutora | `gluteos__maquina-de-abducao-de-quadril` |
| B | Rosca direta (barra W) | `biceps__rosca-direta-com-barra-w` |
| B | Rosca alternada | `biceps__rosca-com-halteres` |
| B | Rosca martelo | `biceps__rosca-martelo` |
| B | Tríceps testa (EZ) | `triceps__triceps-testa-com-barra` |
| B | Tríceps polia (corda) | `triceps__triceps-pulley-corda` |
| B | Mergulho no banco / paralela assistida | `triceps__mergulhos-assistidos-para-triceps` |
| B | Tríceps francês (halter) | `triceps__triceps-frances-com-halteres` |
| B | Rosca concentrada | `biceps__rosca-concentrada` |
| C | Hip thrust (barra) | `gluteos__elevacao-pelvica-com-barra` |
| C | Elevação pélvica no Smith | `gluteos__elevacao-pelvica-na-maquina-smith` |
| C | Cadeira glútea (coice) | `gluteos__gluteo-coice-na-maquina` |
| C | Glúteo 4 apoios | `gluteos__quatro-apoios` |
| C | Abdução no cabo | `gluteos__abducao-de-quadril-com-cabo` |
| C | Stiff sumô (halter) | `pernas__stiff-com-halter` (notas: stance sumô) |
| C | Passada no Smith | `pernas__afundo-na-maquina-smith` |
| C | Ponte unilateral | `gluteos__elevacao-pelvica-unilateral-com-barra` |
| D | Barra fixa assistida | `costas__barra-fixa-assistida` |
| D | Puxada alta | `costas__puxada-alta` |
| D | Remada curvada | `costas__remada-curvada-com-barra` |
| D | Remada unilateral | `costas__serrote` |
| D | Pullover no cabo | `costas__pullover-com-cabo` |
| D | Crucifixo inverso (peck deck) | `trapezio__voador-na-maquina-para-deltoides-posteriores` |
| D | Remada baixa | `costas__remada-sentada-com-cabo` |
| D | Encolhimento | `trapezio__encolhimento-com-halteres` |
| E | Prancha com arraste | `abdomen__prancha-com-arraste-com-disco` |
| E | Abdominal na polia | `abdomen__abdominal-na-polia-ajoelhado` |
| E | Elevação de pernas | `abdomen__elevacao-de-pernas` |
| E | Abdominal oblíquo | `abdomen__abdominal-obliquo-com-peso` |
| E | Prancha lateral dinâmica | `abdomen__prancha-lateral-dinamica` |
| E | Bicicleta no solo | `abdomen__bicicleta-no-solo` |
| E | Vácuo abdominal | `abdomen__vacuo-abdominal` |

Não usar `peitoral__voador-no-pec-deck` no crucifixo inverso (é peito).

### Decision: Persistência via import/SQL, não pelo cliente logado do William

O apply usa `--email lorenamarcondes0710@gmail.com` no script de import (JSON gerado do plano) ou SQL Editor equivalente. Sem service role no `.env.local`, o caminho operacional é SQL no dashboard, como o seed do William.

## Risks / Trade-offs

- [Treino E sem GIF] → ficha completa mesmo assim; lista de pendentes no apply; não inventar pasta Abdômen agora.
- [Stiff sumô ≠ terra sumô] → GIF de stiff com halter + nota de stance, não terra sumô.
- [SQL colado à mão] → JSON + script versionados para repetir; UUID estável.
- [Pedido citou e-mails `lorne…` e `lorana…`] → só a conta que já entrou: `lorenamarcondes0710@gmail.com`.

## Migration Plan

1. Gerar payload idempotente das 5 fichas.
2. Upsert só no `user_id` da Lorena.
3. Conferir counts (5 workouts, 39 exercises) e que William não ganhou linhas.
4. Rollback: `delete from workouts where user_id = <lorena> and id in (<uuids do plano>)` (cascade nos exercícios).

## Open Questions

Nenhuma que altere spec ou tarefas. GIF de core pode entrar depois se a pasta `Exercicios` ganhar Abdômen, sem mudar a ficha.
