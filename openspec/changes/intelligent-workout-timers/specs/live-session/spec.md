# Delta for Live Session

## MODIFIED Requirements

### Requirement: Registro por série
Cada série MUST permitir informar reps e carga (ou duração) individualmente. O check permanece disponível. Editar carga > 0 em exercício por repetição SHALL marcar a série como realizada na UI.

#### Scenario: Marcar série pelo check
- **GIVEN** uma série com reps e carga preenchidos
- **WHEN** o usuário aciona o check
- **THEN** a série fica `completed` e entra no volume da sessão

#### Scenario: Preencher carga marca realizada
- **GIVEN** uma série de Hack com 0 kg
- **WHEN** o usuário informa 40 kg e 10 reps
- **THEN** a série aparece como realizada mesmo sem ter sido o único gesto o check

### Requirement: Volume só com check
O volume e as séries concluídas MUST incluir séries **realizadas**, não apenas as que receberam o check. Uma série de repetição é realizada se `completed` ou (`reps > 0` e `weightKg > 0`). Exercício com 0 kg (canela, duração) conta via check, término do timer de duração ou `completed`. Ao finalizar, o sistema MUST persistir essas séries como concluídas no histórico.

#### Scenario: Finalizar sem check
- **GIVEN** séries com 10 reps e 40 kg preenchidos e `completed` ainda falso
- **WHEN** o usuário finaliza o treino
- **THEN** o histórico conta essas séries no volume
- **AND** elas não ficam pendentes

#### Scenario: Finalizar Treino A preenchido sem check
- **GIVEN** Hack 4×10×40 kg preenchido e `completed` ainda falso
- **WHEN** o usuário finaliza o treino
- **THEN** o histórico conta 4 séries desse exercício
- **AND** o volume inclui 4 × 10 × 40 kg
- **AND** as séries não aparecem como pendentes

#### Scenario: Série intocada não conta
- **GIVEN** séries no valor padrão (reps alvo, 0 kg) nunca editadas
- **WHEN** o usuário finaliza
- **THEN** essas séries permanecem não feitas e não entram no volume
