# Proposal: Login por e-mail e senha

## Why

O OAuth (Google, Facebook, Apple) trava o go-live: cada provedor exige console, Client ID e callback. O BLACKOUT precisa de conta agora, com e-mail válido e confirmação, sem Google Cloud/Meta/Apple. Os botões OAuth MUST permanecer no código, desligados por toggle, para ligar depois sem reescrever o fluxo.

## What Changes

- **BREAKING (UI):** a tela padrão deixa de mostrar Continuar com Google/Facebook/Apple.
- Cadastro e login com e-mail + senha, paleta BLACKOUT.
- Confirmação por e-mail (link do Supabase) antes de entrar no dashboard.
- Allowlist permanece: só e-mails autorizados criam perfil.
- Toggle de ambiente (off por padrão) reexibe os três botões OAuth sem apagar o código.
- Callback PKCE continua existindo para OAuth quando o toggle estiver on e para o retorno do link de confirmação.

## Capabilities

### New Capabilities

- `authentication`: cadastro e login por e-mail/senha com confirmação; OAuth opcional por toggle. A change `user-authentication-multitenancy` ainda não está arquivada; este delta descreve o comportamento visível a partir de agora.

### Modified Capabilities

- *(nenhuma em `openspec/specs/` — autenticação ainda não foi arquivada)*

## Impact

- `components/auth/login-view.tsx`, `/login`, `/auth/callback`, env (`.env.example`, EasyPanel).
- Dashboard do Supabase: Auth → e-mail (Enable signup, Confirm email), SMTP ou e-mail nativo.
- Não mexe em RLS, migração do William, nem na change `intelligent-workout-timers`.
- Não remove arquivos de marca OAuth; só os esconde quando o toggle está off.
