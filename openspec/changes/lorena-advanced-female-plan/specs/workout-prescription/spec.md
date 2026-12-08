# Spec Delta: Workout Prescription

## ADDED Requirements

### Requirement: Notas técnicas e reps como texto livre
Cada exercício MUST aceitar `notes` com a execução técnica e `reps` como texto, incluindo faixas (`8–12`) ou tempo (`30–40s`). Carga inicial MAY ser 0 até a atleta registrar a usada na sessão.

#### Scenario: Prancha com tempo
- **GIVEN** o Treino E da Lorena
- **WHEN** a ficha é aberta
- **THEN** a prancha mostra séries e `reps` com a faixa de segundos
- **AND** as notas descrevem a execução

#### Scenario: Registrar carga depois
- **GIVEN** um exercício do plano com `weightKg` 0
- **WHEN** a Lorena conclui uma série na sessão
- **THEN** a carga e as reps realizadas ficam no histórico dela
- **AND** o exercício pode ser marcado concluído pela sessão atual

### Requirement: GIF só com correspondência fiel
O `gifPath` MUST apontar a um arquivo já existente no catálogo (`Exercicios`) cujo movimento é o mesmo exercício. Se não houver correspondência fiel, `gifPath` MUST ficar vazio e o exercício permanece cadastrado. MUST NOT reusar GIF de outro movimento por semelhança.

#### Scenario: Match de catálogo
- **GIVEN** Agachamento livre com barra no plano
- **WHEN** o exercício é persistido
- **THEN** o GIF é o de agachamento com barra do catálogo

#### Scenario: Sem GIF fiel
- **GIVEN** um movimento de core sem arquivo correspondente em `Exercicios`
- **WHEN** o exercício é persistido
- **THEN** ele entra na ficha sem demonstração
- **AND** a implementação registra o pendente
