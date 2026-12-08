# Design: E-mail/senha e toggle OAuth

## Context

Ver proposal.md. O app já tem `/login` com três botões OAuth, `@supabase/ssr`, `claim_profile` e allowlist. `is_provider_verified` já aceita `email_confirmed_at`. Google no Supabase ainda não está habilitado.

## Goals / Non-Goals

**Goals:**
- Signup/login e-mail+senha com confirmação.
- Esconder OAuth por env, sem apagar o código.
- Reusar callback, cookies, RLS e allowlist.

**Non-Goals:**
- Magic link como único método.
- SMTP custom (vale o e-mail nativo do Supabase no Free).
- Ligar Google/Facebook/Apple nesta change.
- Mudar timers ou migração William.

## Decisions

### Decision: e-mail + senha, não só magic link
Cadastro pede senha (mínimo razoável) e confirmação. Alternativa (só magic link) não deixa “criar conta” explícito.

### Decision: toggle `NEXT_PUBLIC_AUTH_OAUTH`
Valores `true`/`1` mostram os botões. Qualquer outro (incluindo ausente) esconde. Não é toggle na UI do usuário — é env/EasyPanel, para ligar depois sem release de fluxo.

### Decision: confirmação via `signUp` + `emailRedirectTo` `/auth/callback`
Supabase Auth Confirm email = on. O callback já troca `code` e chama `claim_profile`. Sem confirmação, `claim_profile` devolve `email_not_verified` e a UI pede para checar a caixa de entrada.

### Decision: allowlist igual
Signup de e-mail fora da lista autentica no Auth depois do confirm, mas não cria `profiles` e faz sign-out com “acesso não autorizado”.

### Decision: não apagar SVGs/handlers OAuth
`brand-icons.tsx` e `signInWithOAuth` ficam. Só a renderização depende do toggle.

## Risks / Trade-offs

- [E-mail do Supabase cai em spam] → documentar reenvio; SMTP depois se precisar.
- [Toggle `NEXT_PUBLIC_*` exige rebuild] → aceitável; não é chave secreta.
- [Duas changes de `authentication` em voo] → arquivar/sync na ordem: multitenancy depois e-mail, ou sync specs com cuidado.

## Migration Plan

1. Ligar Confirm email no projeto Supabase.
2. Deploy da UI e-mail/senha com OAuth off.
3. William e Lorena criam conta com os e-mails da allowlist e confirmam.
4. Para ligar OAuth depois: credenciais no Supabase + `NEXT_PUBLIC_AUTH_OAUTH=true` e rebuild.

## Open Questions

Nenhuma que altere spec: senha mínima 8 caracteres; tela única com abas Entrar / Criar conta.
