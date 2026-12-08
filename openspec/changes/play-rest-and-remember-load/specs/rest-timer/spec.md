# Spec Delta

## MODIFIED Requirements

### Requirement: Início ao concluir série
O sistema SHALL exibir o card de descanso ao marcar uma série como concluída quando `autoStartRest` estiver ligado e `restSeconds` for maior que zero. O relógio MUST nascer **parado**. A contagem regressiva MUST começar só quando o usuário acionar Play.

#### Scenario: Série concluída com descanso
- **GIVEN** um exercício com 60s de descanso e autoinício ligado
- **WHEN** o usuário marca a série como concluída
- **THEN** o card de descanso aparece em 00:60, parado, com botão Play visível
- **AND** o countdown não corre até o Play

### Requirement: Controles de descanso
O usuário MUST poder iniciar com Play, pausar, retomar com Play, adicionar 15 segundos e encerrar o descanso antecipadamente. Play e Pause MUST ser botões evidentes (ícone e rótulo), não só um ícone minúsculo.

#### Scenario: Pausar e retomar
- **GIVEN** um descanso em andamento
- **WHEN** o usuário pausa e depois aciona Play
- **THEN** a contagem continua a partir do tempo restante no momento da pausa

#### Scenario: Play inicia o descanso
- **GIVEN** o card de descanso parado em 90s
- **WHEN** o usuário toca Play
- **THEN** a contagem regressiva começa a partir de 90s
