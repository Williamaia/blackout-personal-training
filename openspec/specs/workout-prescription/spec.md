# Workout Prescription

## Purpose
Cadastro da ficha de treino: exercícios, séries, reps, carga inicial, descanso por exercício e observações.

## Requirements

### Requirement: Prescrição por exercício
Cada exercício MUST permitir configurar séries, reps (texto), carga em kg, descanso em segundos e notas, de forma independente dos demais.

#### Scenario: Editar descanso de um exercício
- **GIVEN** um treino com Hack e Leg Press
- **WHEN** o usuário define 120s no Hack e 90s no Leg Press
- **THEN** cada exercício guarda o próprio `restSeconds`

### Requirement: Execução por repetição
A prescrição atual MUST tratar todos os exercícios como execução por repetição. Não há tipo de duração.

#### Scenario: Cadastro padrão
- **GIVEN** o formulário de exercício
- **WHEN** o usuário adiciona um movimento do catálogo
- **THEN** o exercício pede séries, reps, carga e descanso, sem campo de duração da série
