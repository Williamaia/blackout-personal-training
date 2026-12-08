# Delta for Authentication

## Purpose
Login com provedores OAuth via Supabase Auth, sessão persistente em cookie e proteção das rotas do BLACKOUT.

## ADDED Requirements

### Requirement: Provedores OAuth
O sistema MUST autenticar com Google, Facebook e Apple via Supabase Auth. Os botões MUST disparar o fluxo OAuth real (não ilustrativos), com estado de carregamento, bloqueio de clique duplo, erro visível e sucesso com redirecionamento ao dashboard.

#### Scenario: Continuar com Google
- **GIVEN** a tela de login
- **WHEN** o usuário escolhe Continuar com Google e conclui o consentimento
- **THEN** o Supabase estabelece sessão
- **AND** se o e-mail for autorizado e verificado, o usuário chega ao dashboard autenticado

#### Scenario: Falha no provedor
- **GIVEN** a tela de login
- **WHEN** o OAuth é cancelado ou o provedor devolve erro
- **THEN** a UI mostra o erro
- **AND** nenhuma sessão autenticada permanece

### Requirement: E-mail verificado pelo provedor
O sistema MUST NOT tratar um e-mail informado no spec ou digitado no frontend como identidade. Só e-mail verificado pelo provedor OAuth conta. MUST NOT criar senhas nem contas fictícias.

#### Scenario: Identidade só após OAuth
- **GIVEN** os e-mails da allowlist documentados
- **WHEN** ninguém autenticou ainda
- **THEN** não existe sessão dessas pessoas
- **AND** o app não inventa password grant

### Requirement: Sessão segura
A sessão MUST viver em cookie gerenciado no servidor (`@supabase/ssr`). Recarregar a página MUST manter o usuário. Logout MUST invalidar a sessão no Auth e limpar dados locais da conta anterior.

#### Scenario: Reload autenticado
- **GIVEN** William autenticado
- **WHEN** ele atualiza a página
- **THEN** permanece autenticado
- **AND** vê só os dados dele

#### Scenario: Troca de pessoa no mesmo aparelho
- **GIVEN** William saiu da conta
- **WHEN** Lorena entra no mesmo dispositivo
- **THEN** a UI não mostra treinos, histórico nem nome do William

### Requirement: Rotas privadas
Visitante sem sessão válida MUST ser enviado a `/login`. `/login` é pública. APIs de dados pessoais MUST recusar requests sem JWT/cookie válido.

#### Scenario: Abrir treinos deslogado
- **GIVEN** nenhuma sessão
- **WHEN** o usuário acessa `/treinos`
- **THEN** é redirecionado para `/login`
