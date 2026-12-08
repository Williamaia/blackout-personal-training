# Tasks

## 1. Fundação Supabase e schema

- [ ] 1.1 Criar projeto Supabase e variáveis `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (client) e `SUPABASE_SERVICE_ROLE_KEY` (somente servidor). *(código e `.env.example` prontos; falta criar o projeto e colar o SQL)*
- [x] 1.2 Migration SQL: `authorized_emails`, `profiles`, `workouts`, `workout_exercises`, `history_entries`, `body_metrics`, `data_migrations`.
- [x] 1.3 RLS em todas as tabelas pessoais; políticas `auth.uid() = user_id`; `authorized_emails` inacessível ao anon/authenticated comum.
- [x] 1.4 Seed da allowlist: os dois e-mails e display names; sem senhas.
- [x] 1.5 Trigger/função: após signup, só cria `profiles` se e-mail allowlisted **e** verificado pelo provedor.

## 2. Auth no Next.js

- [x] 2.1 Cliente `@supabase/ssr` (browser + server + `proxy.ts` no Next 16).
- [x] 2.2 Route Handler `/auth/callback` com troca de code PKCE.
- [x] 2.3 Proxy: rotas de app exigem sessão + perfil existente; senão `/login`.
- [x] 2.4 Logout: `signOut`, limpar caches `blackout:data:v1` e `blackout:session:*`.
- [x] 2.5 Sessão expirada redireciona ao login sem vazar dados do usuário anterior.

## 3. Tela de login

- [x] 3.1 `/login` mobile-first, paleta BLACKOUT, três botões reais (Google, Facebook, Apple) com marca oficial.
- [x] 3.2 Loading, bloqueio de clique duplo, erro visível, sucesso redireciona ao dashboard.
- [x] 3.3 E-mail não autorizado: mensagem clara e sessão encerrada.
- [x] 3.4 Ícones via SVG oficial ou `react-icons`/`simple-icons`, não placeholder.

## 4. Dados por usuário

- [x] 4.1 Provider deixa de usar um único LocalStorage global para treinos/histórico/métricas; passa a ler/escrever no Supabase com a sessão.
- [x] 4.2 Header/perfil mostram `full_name` e `avatar_url` do autenticado.
- [x] 4.3 Logout + login de outra pessoa no mesmo aparelho mostra só os dados dela.
- [x] 4.4 Parar de aplicar `mergeSeedWorkouts` em visitante anônimo; seeds não gravam na conta da Lorena.

## 5. Migração William

- [x] 5.1 No primeiro login do e-mail do William, se LocalStorage tiver dados e `data_migrations` não estiver `done`, migrar em transação.
- [x] 5.2 Idempotência, rollback, preservar IDs quando possível, não sobrescrever.
- [ ] 5.3 Lorena: perfil vazio de treinos/histórico; teste de isolamento (RLS) com duas sessões. *(RLS e conta vazia no código; teste ao vivo depois do projeto Supabase)*
- [x] 5.4 Não executar migração em ambiente real antes da aprovação desta spec (esta tarefa só após o go).

## 6. Segurança e operação

- [x] 6.1 Documentar no README de ops as URLs de callback e env do EasyPanel (sem secrets no git).
- [x] 6.2 Confirmar que service role não entra em bundle client.
- [x] 6.3 Preparar inserção de treinos por `user_id` (script/admin autenticado), sem IA.
- [x] 6.4 Validar OpenSpec após implementação se o comportamento divergir.
