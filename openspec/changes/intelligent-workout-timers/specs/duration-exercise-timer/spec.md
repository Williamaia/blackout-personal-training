# Delta for Duration Exercise Timer

## Purpose
Cronômetro da própria série quando o exercício é por tempo (prancha, isometria), independente do cronômetro de descanso.

## ADDED Requirements

### Requirement: Countdown da série
Ao iniciar uma série `duration`, o sistema MUST contar regressivamente a duração alvo, exibir o tempo restante em destaque, o objetivo e uma barra de progresso.

#### Scenario: Prancha 60s
- **GIVEN** prancha com 3 séries de 60s
- **WHEN** o usuário inicia a série 1
- **THEN** o visor mostra countdown de 60s, o alvo 60s e o progresso

### Requirement: Fim, som e overtime
Ao chegar a zero, o sistema MUST exibir EXERCÍCIO CONCLUÍDO, alerta visual e som se permitido. Se o usuário continuar, MUST contar tempo excedido. Pausar, retomar, reiniciar e finalizar antes MUST estar disponíveis.

#### Scenario: Segurar além do alvo
- **GIVEN** countdown de prancha em 00:00
- **WHEN** o usuário não encerra a série
- **THEN** o visor entra em overtime (`+00:01`…)
- **AND** a série pode ser concluída em seguida com a duração total registrada

#### Scenario: Finalizar antes
- **GIVEN** prancha aos 00:20 restantes de 60s
- **WHEN** o usuário finaliza a série
- **THEN** registra ~40s realizados
- **AND** inicia o descanso do exercício se autoinício estiver ligado

### Requirement: Independência do descanso
O timer de exercício e o de descanso MUST ser independentes. O descanso MUST iniciar só depois da série de duração ser concluída. Os dois MUST NOT contar ao mesmo tempo na UI.

#### Scenario: Descanso depois da prancha
- **GIVEN** série de 60s concluída e descanso 45s
- **WHEN** a série é encerrada
- **THEN** o countdown da prancha some
- **AND** o descanso de 45s começa do zero
