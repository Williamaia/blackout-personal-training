# Proposal: Autenticação e multiusuário

## Why

O BLACKOUT nasceu como app de um aparelho: sem login, sem servidor, tudo em `blackout:data:v1`. Isso impede dois usuários no mesmo PWA e deixa treinos, cargas e medidas só no navegador.

### Background
Não há backend, Supabase, middleware de rota nem `user_id`. Seeds A–E entram no LocalStorage de quem abre o app. William já treinou nesse modelo. Lorena precisa de conta própria, sem herdar histórico nem cargas dele.

### Problem Statement
- Qualquer pessoa com a URL usa o mesmo saco de dados do aparelho.
- Trocar de pessoa no celular mistura ou apaga treinos.
- Dados pessoais não podem continuar só no LocalStorage.
- OAuth precisa validar e-mail no provedor; lista de e-mails no spec não é conta.

### Alternatives Considered
- Auth.js sem Supabase: mais peças (adapter, sessão, DB). Supabase já junta Auth + Postgres + RLS.
- Um perfil local com PIN: não autentica identidade nem isola entre dispositivos.
- Dois PWAs: rejeitado; a plataforma deve ser uma.

## What Changes

- Login real com Google, Facebook e Apple via **Supabase Auth**.
- Allowlist configurável no backend (início: os dois e-mails abaixo). E-mail não autorizado autentica no provedor e é recusado no app, com logout.
- Perfil por `auth.users.id`. Treinos, histórico, sessão concluída, métricas e preferências no Postgres com **RLS**.
- William: migração única do snapshot local para o `user_id` dele. Lorena: conta vazia de dados pessoais (sem treinos/histórico do William).
- Rotas autenticadas; login public; logout limpa cache do aparelho.
- Arquitetura pronta para o Cursor cadastrar treinos no usuário certo (`user_id` explícito). Sem integração com IA nesta change.

E-mails iniciais autorizados (não são contas criadas por nós):
- `williamaiadias@gmail.com` → display name William
- `lorenamarcondes0710@gmail.com` → display name Lorena

### New Capabilities
- Autenticação OAuth e sessão cookie.
- Perfis e allowlist.
- Isolamento RLS.
- Migração do LocalStorage do William.

### Modified Capabilities
- Persistência deixa de ser só LocalStorage para dados pessoais.

## Capabilities

### New Capabilities
- `authentication`: login Google/Facebook/Apple, sessão, logout, rotas.
- `user-profiles`: perfil ligado ao Auth, foto, preferências.
- `authorized-access`: allowlist, convite futuro, recusa de e-mail não autorizado.
- `data-isolation`: `user_id` + RLS em todas as entidades pessoais.
- `data-migration`: uma vez, LocalStorage → William; Lorena sem esses dados.

### Modified Capabilities
- `local-persistence`: fonte da verdade dos dados duráveis passa a ser Postgres; LocalStorage vira cache por usuário (sessão de treino no aparelho) e é limpo no logout.

## Impact

- Novo: Supabase, `@supabase/ssr`, middleware, `/login`, tabelas, env vars.
- Afeta: `hooks/blackout-provider.tsx`, `lib/storage.ts`, layout, perfil, seeds (não mais globais no aparelho anônimo).
- Não altera identidade visual, GIFs, nem a change `intelligent-workout-timers` (timers). Há sobreposição de persistência: dados duráveis no servidor; timer em andamento pode continuar local **por user_id**.
- Secrets só no servidor / EasyPanel. Anon key é pública por desenho do Supabase, limitada por RLS.
