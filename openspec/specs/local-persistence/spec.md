# Local Persistence

## Purpose
Persistência da ficha, sessão ativa, histórico e perfil no LocalStorage do aparelho, sem backend.

## Requirements

### Requirement: Chave única
Os dados MUST ser gravados na chave `blackout:data:v1`, incluindo `session` quando houver treino em andamento.

#### Scenario: Recarregar página com treino ativo
- **GIVEN** uma sessão ativa salva no LocalStorage
- **WHEN** o usuário recarrega a página
- **THEN** a sessão é restaurada, inclusive o estado do descanso se `endsAt` ainda existir

### Requirement: Sem servidor
A aplicação MUST funcionar offline para treinos, histórico e evolução após o JavaScript ter carregado. Perda de conexão MUST NOT apagar a sessão persistida.

#### Scenario: Sem rede
- **GIVEN** dados já hidratados no aparelho
- **WHEN** a conexão cai
- **THEN** o usuário continua registrando séries e o estado permanece no LocalStorage
