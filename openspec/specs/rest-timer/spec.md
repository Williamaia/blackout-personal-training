# Rest Timer

## Purpose
Cronômetro de descanso entre séries no modo treino, com tempo definido por exercício e persistência junto da sessão ativa.

## Requirements

### Requirement: Descanso configurado por exercício
Cada exercício da ficha MUST ter `restSeconds` próprio. O cronômetro de descanso SHALL usar o valor do exercício atual, não um único tempo global obrigatório. O perfil MAY definir um descanso padrão só para novos exercícios.

#### Scenario: Tempos diferentes na mesma sessão
- **GIVEN** Hack com 90s de descanso e Extensora com 60s
- **WHEN** o usuário conclui uma série de cada exercício
- **THEN** o cronômetro inicia com 90s no Hack e 60s na Extensora

### Requirement: Início ao concluir série
O sistema SHALL iniciar o descanso automaticamente ao marcar uma série como concluída quando `autoStartRest` estiver ligado e `restSeconds` for maior que zero.

#### Scenario: Série concluída com descanso
- **GIVEN** um exercício com 60s de descanso e autoinício ligado
- **WHEN** o usuário marca a série como concluída
- **THEN** o cronômetro inicia a contagem regressiva a partir de 60s

### Requirement: Controles de descanso
O usuário MUST poder pausar, retomar, adicionar 15 segundos e encerrar o descanso antecipadamente.

#### Scenario: Pausar e retomar
- **GIVEN** um descanso em andamento
- **WHEN** o usuário pausa e depois retoma
- **THEN** a contagem continua a partir do tempo restante no momento da pausa

### Requirement: Término em zero
Quando o tempo restante chega a zero, o cronômetro SHALL parar em 00:00, marcar o descanso como não em execução e MAY emitir som se `restSound` estiver ligado. O relógio MUST NOT exibir tempo negativo.

#### Scenario: Descanso chega a zero
- **GIVEN** um descanso de 60s em execução
- **WHEN** o instante `endsAt` é atingido
- **THEN** o visor mostra 00:00 e o estado deixa de estar em execução
