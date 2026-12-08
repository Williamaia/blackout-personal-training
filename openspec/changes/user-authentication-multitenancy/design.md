# Design: Auth Supabase e isolamento

## Context

Não existe infraestrutura de backend. `BlackoutProvider` hidrata e grava `workouts`, `history`, `session`, `profile`, `metrics` no LocalStorage. Seeds A–E são mesclados no cliente. EasyPanel hoje só serve o Next estático/SSR sem banco.

A change `intelligent-workout-timers` (ainda não implementada) mexe em timestamps de descanso. Esta change não redesenha cronômetros. Depois das duas: **Postgres** guarda fichas/histórico/métricas; **LocalStorage namespaced** (`blackout:session:{userId}`) MAY guardar só o treino em andamento no aparelho.

## Goals / Non-Goals

**Goals:**
- OAuth real (Google, Facebook, Apple) com e-mail verificado pelo provedor.
- Dois usuários iniciais via allowlist; novos só com inclusão na allowlist (base do convite).
- RLS: nenhum SELECT/INSERT/UPDATE/DELETE cruzado.
- Migrar dados locais para William uma vez; Lorena isolada.
- Sessão em cookie HTTP; middleware protege rotas.

**Non-Goals:**
- Senha/e-mail mágico nesta change.
- Criar usuários no Auth com senha inventada.
- ChatGPT/API de IA.
- Sincronizar o cronômetro em andamento entre dois aparelhos.
- Admin UI completa de convites (só tabela/allowlist + fluxo documentado).

## Decisions

### Decision: Supabase Auth + `@supabase/ssr` no App Router
Cookie de sessão no servidor (middleware + Route Handler `auth/callback`). Client usa anon key. Service role **somente** em jobs de provisionamento no servidor, nunca no browser.

PKCE / OAuth redirect: `{origin}/auth/callback` e as URLs do EasyPanel (`https://blackout-blackout.stkhc9.easypanel.host/auth/callback` e localhost).

### Decision: Allowlist em tabela `authorized_emails`, não só env
Env `AUTHORIZED_EMAILS` serve de seed na migration. Tabela permite incluir gente depois sem redeploy. Trigger/função após `auth.users` insert: se e-mail (normalizado, lower trim) não está na lista **ou** o provedor não marca e-mail como verificado → não cria `profiles`, registra tentativa, e o app faz sign-out com mensagem “Acesso não autorizado”.

Não confiar em `user_metadata` do cliente para autorizar.

### Decision: `profiles.id` = `auth.users.id`
Preferências atuais do tipo `Profile` (rest, som, meta) vão em `profiles` (colunas ou `preferences jsonb`). Avatar vem do provedor na primeira vez; o usuário MAY trocar depois.

Display names iniciais (aplicados só se o perfil ainda não tiver nome):
- williamaiadias@gmail.com → William
- loranamarcondes0710@gmail.com → Lorena

### Decision: todas as entidades pessoais com `user_id uuid references auth.users not null`
Tabelas: `profiles`, `workouts`, `workout_exercises`, `history_entries`, `history_sets` (ou JSONB do entry), `body_metrics`, `authorized_emails`, `data_migrations`.

RLS padrão: `using (auth.uid() = user_id) with check (auth.uid() = user_id)`.
`authorized_emails`: leitura só service role / políticas de admin; o cliente não lista a allowlist.

Catálogo de GIFs (`data/exercises.json`, `public/Exercicios`) continua **público** (não é dado pessoal).

### Decision: sessão de treino em andamento
`history` ao finalizar → Postgres imediato. Sessão ativa MAY permanecer no aparelho sob chave com `userId`, para o cronômetro sobreviver a reload sem round-trip. Logout e troca de conta MUST apagar essa chave e o `blackout:data:v1` legado.

### Decision: migração William
Critérios para rodar, **somente** se `auth.email` = `williamaiadias@gmail.com` (case-insensitive) e não existe linha em `data_migrations` com `source = 'localstorage-v1'` e `status = 'done'` para esse `user_id`:

1. Ler snapshot `blackout:data:v1` neste dispositivo.
2. Se vazio, marcar `skipped_empty` e não inventar treinos.
3. Se houver dados: transação insere workouts/history/metrics com o `user_id` do William. IDs originais preservados quando forem UUID; senão remap + tabela de mapa. Seeds já no snapshot entram como treinos **dele**, não como template global.
4. Commit → `data_migrations.status = done` com hash/contagem. Falha → rollback, `status = failed`, snapshot local **intocado**.
5. Não rodar de novo se `done`. Não mesclar em cima de linhas já migradas (idempotente).

Lorena: nenhum passo lê o LocalStorage do William. Primeiro login dela cria perfil + preferências default, **zero** workouts/history/metrics. Templates A–E **não** são copiados automaticamente para ela (evita parecer dado do William). Ela cadastra ou o Cursor insere depois com o `user_id` dela.

### Decision: prompts futuros / Cursor
Toda inserção de treino exige `user_id`. Seeds deixam de ser globais no cliente. Um script ou tarefa futura recebe e-mail ou user id alvo. Sem endpoint público sem Auth.

### Decision: Facebook/Apple/Google no mesmo Auth
Três `signInWithOAuth`. Contas com o mesmo e-mail verificado MUST ser ligadas (Supabase Automatic Linking quando possível) para William não duplicar perfil se usar outro provedor depois.

Apple: e-mail pode ser Hide My Email; a allowlist MUST aceitar só os e-mails canônicos informados, não o relay, salvo o usuário autorizar o relay explicitamente na allowlist. Documentar isso no setup da Apple.

## Banco (proposta)

```sql
authorized_emails (email citext pk, display_name text, created_at, created_by)
profiles (id uuid pk = auth.uid(), email, full_name, avatar_url, auth_provider, preferences jsonb, created_at, updated_at)
workouts (id uuid pk, user_id uuid not null, name, description, muscle_groups, weekdays, created_at, updated_at)
workout_exercises (id uuid pk, workout_id uuid, user_id uuid not null, ...prescription fields..., position)
history_entries (id uuid pk, user_id uuid not null, workout_id, payload jsonb or normalized sets, totals, started_at, finished_at)
body_metrics (id uuid pk, user_id uuid not null, date, measurements jsonb)
data_migrations (id, user_id, source, status, stats jsonb, created_at)
```

RLS em todas menos catálogo estático. `workout_exercises.user_id` denormalizado para política simples.

## Risks / Trade-offs

- Apple exige conta de desenvolvedor paga e domínio HTTPS — EasyPanel `easypanel.host` serve para teste; App Store review só se houver app nativo depois.
- Facebook Login em desenvolvimento exige app Meta e e-mails de teste.
- Service role vazado quebra RLS: só server, nunca `NEXT_PUBLIC_`.
- LocalStorage antigo em outros aparelhos do William: migração é **por dispositivo na primeira sessão**; aparelhos seguintes não devem reenviar se `done`. Export/import manual permanece como recuperação.
- Change de timers em paralelo: implementar auth sem assumir o novo `plannedEndsAt`; mapear `session` legado.

## OAuth — configurações externas

Ver lista na entrega (Google Cloud, Meta, Apple, Supabase Redirect URLs, EasyPanel env).
