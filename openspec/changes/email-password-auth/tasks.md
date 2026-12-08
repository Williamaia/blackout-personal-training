# Tasks

## 1. Toggle e formulário

- [x] 1.1 Ler `NEXT_PUBLIC_AUTH_OAUTH` (true/1 = on, demais = off) e verificar que off é o padrão sem a variável.
- [x] 1.2 Trocar `/login` para Entrar / Criar conta com e-mail, senha, validação, loading e erros visíveis; verificar visual BLACKOUT.
- [x] 1.3 Renderizar Google/Facebook/Apple só com o toggle on; verificar que o código OAuth permanece.

## 2. Signup, confirmação e sessão

- [x] 2.1 `signUp` com `emailRedirectTo` `/auth/callback` e mensagem de “confirme o e-mail”; verificar que o dashboard não abre antes.
- [x] 2.2 `signInWithPassword` após confirmado; e-mail não confirmado ou fora da allowlist mostra erro e não entra; verificar callback + `claim_profile`.
- [x] 2.3 Documentar em `docs/ops.md` e `.env.example`: Confirm email no Supabase, Redirect URLs, `NEXT_PUBLIC_AUTH_OAUTH`.

## Workflow follow-up

- Implementar só após aprovação explícita desta change.
- Archive depois da revisão.
