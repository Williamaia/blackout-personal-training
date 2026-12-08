# Delta for Authorized Access

## Purpose
Controlar quem pode usar o BLACKOUT por lista de e-mails no backend, com caminho para novos convites.

## ADDED Requirements

### Requirement: Allowlist no backend
O conjunto de e-mails autorizados MUST viver no backend (tabela `authorized_emails`, com seed inicial). MUST ser configurável sem recompilar o cliente. Os dois e-mails iniciais são `williamaiadias@gmail.com` e `loranamarcondes0710@gmail.com`.

#### Scenario: Inclusão futura
- **GIVEN** um terceiro e-mail ainda não autorizado
- **WHEN** um operador insere esse e-mail na allowlist
- **THEN** o próximo OAuth com esse e-mail verificado pode criar perfil
- **AND** o cliente não precisa de release só por causa do e-mail

### Requirement: Recusa de e-mail não autorizado
Se o provedor autentica um e-mail fora da allowlist, o sistema MUST recusar o acesso, NÃO criar perfil de dados, encerrar a sessão e informar que o acesso não foi autorizado.

#### Scenario: Gmail fora da lista
- **GIVEN** allowlist só com William e Lorena
- **WHEN** outra conta Google conclui o OAuth
- **THEN** o usuário não entra no dashboard
- **AND** não surgem linhas de treino para esse `auth.uid()`

### Requirement: Não impersonar
Um usuário autenticado MUST NOT ler ou gravar o perfil de outro, mesmo enviando outro `user_id` no request.

#### Scenario: Request forjado
- **GIVEN** sessão da Lorena
- **WHEN** o cliente pede recursos com o user id do William
- **THEN** o Postgres/RLS nega
- **AND** a API não devolve os treinos dele
