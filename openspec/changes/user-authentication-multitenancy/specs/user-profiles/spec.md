# Delta for User Profiles

## Purpose
Perfil persistido no Postgres, 1:1 com o usuário autenticado no Supabase Auth, com preferências e foto.

## ADDED Requirements

### Requirement: Perfil ligado ao Auth
Cada usuário autorizado MUST ter `profiles.id` igual a `auth.users.id`, com e-mail, nome, avatar, provedor, timestamps e preferências. O frontend MUST NOT aceitar um `user_id` escolhido pelo cliente para criar ou trocar de perfil.

#### Scenario: Primeiro login da Lorena
- **GIVEN** `lorenamarcondes0710@gmail.com` na allowlist e OAuth válido
- **WHEN** ela autentica pela primeira vez
- **THEN** um perfil é criado com esse `id`
- **AND** o nome de exibição inicial é Lorena se ainda vazio

#### Scenario: Primeiro login do William
- **GIVEN** `williamaiadias@gmail.com` na allowlist e OAuth válido
- **WHEN** ele autentica pela primeira vez
- **THEN** o perfil usa o `id` do Auth
- **AND** o nome de exibição inicial é William se ainda vazio

### Requirement: Preferências por usuário
Descanso padrão, som, autoinício de timer e demais flags de perfil atuais MUST ser por usuário, no servidor, não num Profile global de LocalStorage.

#### Scenario: Preferência isolada
- **GIVEN** William com `restSound` desligado
- **WHEN** Lorena entra com o default ligado
- **THEN** a preferência dela não altera a do William
