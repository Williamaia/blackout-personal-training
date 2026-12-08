# Operação: Auth, Supabase e EasyPanel

O BLACKOUT autentica por **e-mail e senha** com confirmação. Google, Facebook e Apple ficam no código, **desligados** até `NEXT_PUBLIC_AUTH_OAUTH=true`. Dados pessoais ficam no Postgres com RLS. A anon/publishable key pode ir no cliente; a **service role nunca**.

## 1. Projeto Supabase

1. Crie o projeto.
2. SQL Editor: rode `supabase/migrations/20261207120000_init_auth.sql`.
3. Authentication → Providers → **Email**:
   - Enable Email
   - **Confirm email**: ligado
   - Confirm signup envia o link para `/auth/callback`
4. Authentication → URL configuration:
   - Site URL: `http://localhost:3000` no dev; em produção `https://blackout-blackout.stkhc9.easypanel.host`
   - Redirect URLs:
     - `http://localhost:3000/auth/callback`
     - `https://blackout-blackout.stkhc9.easypanel.host/auth/callback`
5. OAuth (Google/Facebook/Apple) só quando o toggle estiver on. Até lá, deixe os provedores desligados no dashboard.

Allowlist inicial (tabela `authorized_emails`, sem senha inventada por nós):

- `williamaiadias@gmail.com` → William
- `lorenamarcondes0710@gmail.com` → Lorena

Para convidar alguém depois: `insert into authorized_emails (email, display_name) values ('email@dominio', 'Nome');` — sem redeploy do app.

## 2. Toggle OAuth

Padrão: botões escondidos.

Para reexibir Google/Facebook/Apple:

```
NEXT_PUBLIC_AUTH_OAUTH=true
```

Rebuild no EasyPanel (é `NEXT_PUBLIC_*`). Ainda é preciso ligar cada provedor no Supabase e as credenciais (Google Cloud, Meta, Apple). Callback do Supabase:

`https://YOUR_PROJECT.supabase.co/auth/v1/callback`

## 3. EasyPanel

Variáveis (rebuild depois de incluir `NEXT_PUBLIC_*`):

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_AUTH_OAUTH
SUPABASE_SERVICE_ROLE_KEY
```

`SUPABASE_SERVICE_ROLE_KEY` é só para o script admin no servidor. **Não** use `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`.

## 4. Inserir treinos em um usuário

Não existe mais seed global no cliente. Plano avançado da Lorena:

```bash
node scripts/lorena-advanced-plan.mjs
node scripts/import-workouts.mjs --email lorenamarcondes0710@gmail.com --file data/lorena-advanced-plan.json
```

Sem service role, rode `scripts/seed-lorena-advanced-plan.sql` no SQL Editor. Se o plano já existir e só faltar os GIFs do Treino E, rode `scripts/update-lorena-abdomen-gifs.sql`. Outro backup:

```bash
node scripts/import-workouts.mjs --email lorenamarcondes0710@gmail.com --file backup.json
```

O JSON segue o formato de backup do perfil. O script resolve o `user_id` pelo e-mail em `profiles` e recusa e-mail fora da allowlist.

## 5. Isolamento

`select * from workouts` só devolve linhas do `auth.uid()` da sessão. `authorized_emails` não é legível pelo anon/authenticated.
