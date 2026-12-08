# Delta for Workout Prescription

## MODIFIED Requirements

### Requirement: Execução por repetição
Cada exercício MUST ter `executionType`: `repetitions` (padrão) ou `duration`. Dados antigos sem o campo SHALL ser lidos como `repetitions`.

#### Scenario: Cadastro padrão
- **GIVEN** o formulário de exercício
- **WHEN** o usuário adiciona um movimento do catálogo
- **THEN** o exercício pede séries, reps, carga e descanso
- **AND** o tipo padrão é repetição

#### Scenario: Ficha antiga
- **GIVEN** um treino seed sem `executionType`
- **WHEN** o app hidrata os dados
- **THEN** os exercícios se comportam como por repetição
- **AND** séries, reps, carga e descanso continuam editáveis

## ADDED Requirements

### Requirement: Prescrição por duração
Exercício `duration` MUST permitir séries, duração alvo em segundos, descanso e notas. Reps de carga MAY ficar ocultas ou irrelevantes para o timer; carga continua opcional para histórico.

#### Scenario: Cadastrar prancha
- **GIVEN** o formulário de exercício
- **WHEN** o usuário escolhe duração, 3 séries, 60s, descanso 45s
- **THEN** a ficha grava `executionType: duration`, `durationSeconds: 60`, `sets: 3`, `restSeconds: 45`
