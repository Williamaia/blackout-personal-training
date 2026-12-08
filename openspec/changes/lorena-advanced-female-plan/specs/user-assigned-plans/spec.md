# Spec Delta: Planos atribuídos a um usuário

## Purpose
Permitir atribuir um plano de treino nomeado a um único e-mail allowlisted, persistido no `user_id` real, sem seed global e sem vazar para outros usuários.

## ADDED Requirements

### Requirement: Destino explícito por e-mail allowlisted
Um cadastro de plano MUST informar o e-mail autorizado do dono e gravar todas as fichas e exercícios com o `user_id` do perfil correspondente. MUST NOT criar conta nova. MUST NOT gravar no perfil de outra pessoa.

#### Scenario: Plano só na Lorena
- **GIVEN** perfil existente de `lorenamarcondes0710@gmail.com`
- **WHEN** o plano TREINO AVANÇADO FEMININO — 30 DIAS é cadastrado
- **THEN** as fichas nascem com o `user_id` desse perfil
- **AND** `williamaiadias@gmail.com` não vê essas fichas

#### Scenario: Sem segunda conta
- **GIVEN** a Lorena já autenticada com `lorenamarcondes0710@gmail.com`
- **WHEN** o plano é aplicado
- **THEN** não surge outro usuário Auth nem outro `profiles` para o mesmo nome

### Requirement: Idempotência
Reaplicar o mesmo plano no mesmo usuário MUST atualizar as fichas estáveis do plano e MUST NOT duplicar treinos nem exercícios.

#### Scenario: Segunda execução
- **GIVEN** o plano já cadastrado na Lorena
- **WHEN** a operação roda de novo
- **THEN** ela continua com cinco fichas A–E desse plano
- **AND** o total de exercícios do plano permanece 39

### Requirement: Conteúdo do plano avançado feminino
O plano da Lorena MUST se chamar TREINO AVANÇADO FEMININO — 30 DIAS e MUST incluir exatamente as fichas A–E da prescrição (Perna, Braço, Glúteo, Costas, Abdômen e Cintura), com os 39 exercícios, séries e reps/tempo da referência. A descrição das fichas MUST trazer divisão semanal (incluindo sábado cardio/mobilidade e domingo descanso ativo), progressão de 30 dias e orientações gerais.

#### Scenario: Lorena abre os treinos
- **GIVEN** ela autenticada após o cadastro
- **WHEN** abre a lista de treinos
- **THEN** vê A–E do plano avançado
- **AND** cada ficha mostra os exercícios, séries e reps da referência
- **AND** sábado e domingo aparecem nas orientações do plano, sem virar ficha extra de 39 exercícios

### Requirement: Isolamento e UI existente
O plano MUST usar as telas já existentes de lista, detalhe, sessão e histórico. Cargas e sessões concluídas MUST ficar só no `user_id` da Lorena. MUST NOT existir seed global anônimo desse plano.

#### Scenario: William intacto
- **GIVEN** William com as próprias fichas
- **WHEN** o plano da Lorena é persistido
- **THEN** os treinos e o histórico dele permanecem
- **AND** ele não recebe A–E do plano feminino
