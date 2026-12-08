# Delta for Rest Timer

## MODIFIED Requirements

### Requirement: Término em zero
Quando o tempo planejado é atingido, o sistema MUST manter o cronômetro em execução no modo overtime. O visor MUST passar de 00:00 para tempo excedido (`+00:01`, `+00:02`, …). O alerta visual vermelho piscante MUST permanecer até o usuário iniciar a próxima série ou encerrar o descanso. O relógio MUST NOT parar em zero nem apagar `plannedEndsAt` só porque o restante chegou a zero.

#### Scenario: Descanso chega a zero
- **GIVEN** um descanso de 60s em execução
- **WHEN** o instante planejado é atingido
- **THEN** o visor pode mostrar 00:00 no instante da virada
- **AND** em seguida entra em overtime em vez de parar o estado

#### Scenario: Descanso de 60s vira overtime
- **GIVEN** um descanso de 60s em execução
- **WHEN** o instante planejado é atingido e o usuário permanece na tela
- **THEN** o rótulo muda para DESCANSO FINALIZADO
- **AND** o contador fica vermelho, pisca de forma suave e avança `+00:01`, `+00:02`
- **AND** o alerta continua até a próxima série ou até encerrar o descanso

#### Scenario: Encerrar no overtime
- **GIVEN** descanso em overtime
- **WHEN** o usuário encerra o descanso
- **THEN** o cronômetro some
- **AND** o estado persistido não volta a contar esse descanso

### Requirement: Início ao concluir série
O sistema SHALL iniciar o descanso automaticamente ao concluir uma série de fato (check, timer de duração encerrado, ou série de repetição marcada como realizada com carga), quando `autoStartRest` estiver ligado e `restSeconds` > 0. Digitar carga tecla a tecla MUST NOT disparar um descanso novo a cada keystroke.

#### Scenario: Série concluída com descanso
- **GIVEN** um exercício com 60s de descanso e autoinício ligado
- **WHEN** o usuário marca a série como concluída
- **THEN** o cronômetro inicia a contagem regressiva a partir de 60s

#### Scenario: Check inicia descanso
- **GIVEN** exercício com 90s e autoinício ligado
- **WHEN** o usuário marca a série no check
- **THEN** o descanso inicia em 90s com rótulo TEMPO RESTANTE

## ADDED Requirements

### Requirement: Visual de descanso
Durante o restante, o sistema MUST exibir contador grande, texto TEMPO RESTANTE e barra de progresso na paleta preto/branco/#E32636. Após o fim, MUST exibir DESCANSO FINALIZADO, contador vermelho e indicação do excedente. Animações MUST ser suaves; `reduceMotion` MUST reduzir o pisca.

#### Scenario: Paleta
- **GIVEN** descanso em andamento
- **WHEN** o cronômetro é exibido
- **THEN** não introduz cores fora da identidade BLACKOUT
