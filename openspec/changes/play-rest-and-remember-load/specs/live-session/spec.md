# Spec Delta

## ADDED Requirements

### Requirement: Prefill da última carga e reps
Ao criar a sessão, cada série MUST abrir com a carga e as reps da última série **concluída** daquele exercício no histórico do usuário (mesmo `workoutExerciseId`, senão mesmo `catalogId`). Se não houver histórico, MUST usar a prescrição da ficha. O alvo textual (`8-12`) MUST permanecer visível e inalterado.

#### Scenario: Segundo treino no Hack
- **GIVEN** histórico com Hack 10 reps × 40 kg concluído
- **WHEN** o usuário inicia de novo o Treino A
- **THEN** as séries do Hack abrem com 10 reps e 40 kg, alvo ainda 8-12

#### Scenario: Primeira vez no exercício
- **GIVEN** exercício sem série concluída no histórico
- **WHEN** o usuário inicia o treino
- **THEN** reps e carga vêm da ficha (incluindo 0 kg se a ficha estiver zerada)

### Requirement: Copiar carga e reps nas séries seguintes
Quando o usuário altera reps ou carga de uma série, as séries posteriores **ainda não concluídas** do mesmo exercício MUST receber o mesmo valor, até o usuário editar uma delas. MUST NOT incrementar sozinho.

#### Scenario: Digitar carga na série 1
- **GIVEN** Hack com 4 séries em 40 kg
- **WHEN** o usuário muda a série 1 para 42,5 kg
- **THEN** as séries 2–4 passam a 42,5 kg se ainda não estiverem concluídas
