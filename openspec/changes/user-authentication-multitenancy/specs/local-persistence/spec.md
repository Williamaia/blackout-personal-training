# Delta for Local Persistence

## MODIFIED Requirements

### Requirement: Chave única
Dados duráveis (fichas, histórico, métricas, perfil) MUST viver no Postgres do usuário autenticado, não como única cópia em `blackout:data:v1`. O aparelho MAY guardar cache da sessão de treino em andamento em chave namespaced pelo `user_id`. Recarregar a página MUST restaurar a sessão autenticada e, se houver treino em andamento neste aparelho, o estado local desse treino.

#### Scenario: Recarregar página com treino ativo
- **GIVEN** uma sessão ativa salva no cache local namespaced do usuário autenticado
- **WHEN** o usuário recarrega a página
- **THEN** a sessão é restaurada, inclusive o estado do descanso se o timestamp alvo ainda existir
- **AND** os treinos listados vêm do servidor daquele `user_id`

### Requirement: Sem servidor
O app MUST exigir backend (Supabase) para login e para ler/gravar dados duráveis. Perda de conexão MUST NOT apagar o cache local da sessão em andamento já hidratada. MUST NOT usar a perda de rede como desculpa para misturar dados de outro usuário. Visitante offline sem sessão MUST permanecer no login.

#### Scenario: Sem rede
- **GIVEN** dados já hidratados no aparelho para o usuário autenticado
- **WHEN** a conexão cai
- **THEN** o usuário pode continuar a série em andamento no cache local
- **AND** o histórico durável sincroniza quando a rede voltar
- **AND** nenhum dado de outro usuário é lido do `blackout:data:v1` legado

## ADDED Requirements

### Requirement: Limpeza no logout
Logout e troca de conta MUST remover o snapshot legado `blackout:data:v1` e os caches `blackout:session:*` da conta anterior neste aparelho.

#### Scenario: Sair da conta
- **GIVEN** William com cache local
- **WHEN** ele faz logout
- **THEN** o próximo visitante não vê dashboard nem treinos dele sem autenticar
