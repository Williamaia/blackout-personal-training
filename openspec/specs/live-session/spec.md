# Live Session

## Purpose
Registro de séries, cargas e conclusão durante um treino em andamento, com persistência local e histórico ao finalizar.

## Requirements

### Requirement: Registro por série
Cada série MUST permitir informar reps e carga individualmente e marcar conclusão via controle explícito (check).

#### Scenario: Marcar série pelo check
- **GIVEN** uma série com reps e carga preenchidos
- **WHEN** o usuário aciona o check
- **THEN** a série fica `completed` e entra no volume da sessão

### Requirement: Volume só com check
O volume e a contagem de séries concluídas MUST considerar apenas séries com `completed === true`. Preencher carga e reps sem o check SHALL deixar a série pendente no histórico.

#### Scenario: Finalizar sem check
- **GIVEN** séries com 10 reps e 40 kg preenchidos e `completed` falso
- **WHEN** o usuário finaliza o treino
- **THEN** o histórico mostra as séries como pendentes e o volume fica 0 kg

### Requirement: Histórico ao finalizar
Ao finalizar, o sistema SHALL gravar a sessão em histórico com duração, volume, totais de séries e o detalhe de cada série.

#### Scenario: Treino finalizado
- **GIVEN** uma sessão ativa
- **WHEN** o usuário confirma finalizar
- **THEN** a sessão deixa de estar ativa e um registro aparece em Histórico
