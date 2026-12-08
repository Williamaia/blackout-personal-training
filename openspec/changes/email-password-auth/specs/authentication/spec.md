# Delta for Authentication

## Purpose
Permitir criar conta e entrar no BLACKOUT com e-mail válido e senha, depois de confirmar o e-mail, mantendo Google/Facebook/Apple no código desligados por toggle.

## ADDED Requirements

### Requirement: Cadastro com e-mail e senha
A tela de acesso MUST oferecer criar conta e entrar com e-mail e senha. O e-mail MUST ser validado em formato. A UI MUST seguir a paleta BLACKOUT. MUST NOT exigir Google, Facebook ou Apple para o fluxo padrão.

#### Scenario: Criar conta
- **GIVEN** visitante em `/login`
- **WHEN** informa e-mail válido, senha e confirma o cadastro
- **THEN** o sistema inicia o signup
- **AND** mostra que é preciso confirmar o e-mail
- **AND** não libera o dashboard antes da confirmação

#### Scenario: E-mail inválido
- **GIVEN** o formulário de cadastro
- **WHEN** o e-mail não tem formato válido
- **THEN** o envio é recusado
- **AND** a UI explica o erro

### Requirement: Confirmação de e-mail
O sistema MUST enviar um e-mail de confirmação. Clicar no link MUST marcar o e-mail como verificado. Sessão sem e-mail confirmado MUST NOT acessar o dashboard. MUST NOT tratar e-mail só digitado no front como identidade.

#### Scenario: Link de confirmação
- **GIVEN** cadastro pendente
- **WHEN** a pessoa abre o link do e-mail
- **THEN** o e-mail fica confirmado
- **AND** se estiver na allowlist, o perfil é criado e ela entra no dashboard

#### Scenario: Tentar entrar sem confirmar
- **GIVEN** conta criada e e-mail ainda não confirmado
- **WHEN** ela tenta login com senha
- **THEN** o dashboard não abre
- **AND** a UI pede para confirmar o e-mail

### Requirement: Login com senha após confirmação
Depois do e-mail confirmado e do perfil autorizado, o sistema MUST autenticar com e-mail e senha, manter sessão em cookie e redirecionar ao dashboard.

#### Scenario: Entrar
- **GIVEN** William com e-mail confirmado na allowlist
- **WHEN** ele informa e-mail e senha corretos
- **THEN** chega ao dashboard autenticado

### Requirement: Toggle de OAuth
Google, Facebook e Apple MUST permanecer implementados. MUST ficar ocultos enquanto o toggle de ambiente estiver desligado. Ligar o toggle MUST reexibir os três botões sem novo desenvolvimento de fluxo. O padrão MUST ser desligado.

#### Scenario: Toggle desligado
- **GIVEN** o toggle de OAuth off
- **WHEN** o visitante abre `/login`
- **THEN** não vê botões Google, Facebook nem Apple
- **AND** vê cadastro/login por e-mail

#### Scenario: Toggle ligado
- **GIVEN** o toggle de OAuth on
- **WHEN** o visitante abre `/login`
- **THEN** os três botões OAuth aparecem além do fluxo de e-mail
