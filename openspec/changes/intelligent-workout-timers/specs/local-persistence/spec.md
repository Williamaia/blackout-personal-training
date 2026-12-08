# Delta for Local Persistence

## ADDED Requirements

### Requirement: Relógio por timestamp
A fonte da verdade dos cronômetros MUST ser timestamp (`plannedEndsAt`, `startedAt`), não o acumulado de `setInterval`. O intervalo MUST apenas atualizar a pintura. Recarregar, apagar a tela, ir para segundo plano ou perder rede MUST NOT atrasar o tempo real ao voltar.

#### Scenario: Tela apagada no descanso
- **GIVEN** descanso de 90s iniciado em T0
- **WHEN** o usuário deixa o app em segundo plano por 40s e volta
- **THEN** o restante é 50s (±1s), não 90s menos só os ticks recebidos

#### Scenario: Reload no overtime
- **GIVEN** descanso cujo `plannedEndsAt` já passou
- **WHEN** a página é recarregada
- **THEN** o UI reabre em DESCANSO FINALIZADO com o excedente correto
- **AND** não grava restante 0 de forma a perder o overtime

### Requirement: Dois timers persistidos
Sessão ativa MUST persistir descanso e timer de exercício (se houver) no mesmo `blackout:data:v1`. Só um dos dois MUST estar visualmente ativo. Hidratação MUST recalcular os dois a partir dos timestamps.

#### Scenario: Reload no meio da prancha
- **GIVEN** série de duração de 60s iniciada há 20s
- **WHEN** o usuário recarrega
- **THEN** o countdown da prancha retoma em ~40s
- **AND** o descanso ainda não começou
