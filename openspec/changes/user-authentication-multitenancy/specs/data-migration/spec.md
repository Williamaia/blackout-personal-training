# Delta for Data Migration

## Purpose
Levar uma vez os dados locais existentes para o perfil do William, sem copiá-los para a Lorena e sem duplicar se a migração já rodou.

## ADDED Requirements

### Requirement: Destino só o William
O snapshot `blackout:data:v1` do aparelho MUST ser associado exclusivamente ao usuário cujo e-mail verificado é `williamaiadias@gmail.com`. A Lorena MUST começar sem esses treinos, históricos, cargas e medidas.

#### Scenario: Primeiro login do William com dados locais
- **GIVEN** LocalStorage com Treino A–E e histórico
- **WHEN** William autentica e a migração ainda não está `done`
- **THEN** esses registros passam a ter o `user_id` dele no Postgres
- **AND** o snapshot local não é apagado até o commit bem-sucedido

#### Scenario: Primeiro login da Lorena
- **GIVEN** o mesmo aparelho ainda com LocalStorage do William
- **WHEN** Lorena autentica
- **THEN** o processo de migração não grava esses dados nela
- **AND** a conta dela nasce sem histórico do William

### Requirement: Idempotência e falha
A migração MUST registrar status (`done`, `failed`, `skipped_empty`). MUST NOT duplicar nem sobrescrever linhas já migradas. Falha MUST fazer rollback no banco e preservar o LocalStorage para retry.

#### Scenario: Segunda abertura
- **GIVEN** `data_migrations` `done` para o William e fonte `localstorage-v1`
- **WHEN** ele abre o app de novo
- **THEN** a importação não insere os mesmos treinos outra vez

#### Scenario: Falha no meio
- **GIVEN** erro no insert do histórico
- **WHEN** a transação aborta
- **THEN** o Postgres não fica pela metade
- **AND** o LocalStorage permanece para nova tentativa
