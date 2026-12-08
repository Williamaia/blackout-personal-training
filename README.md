# BLACKOUT

Aplicativo pessoal de treinos. **TRAIN HARD. TRACK EVERYTHING.**

## Como rodar

```bash
npm install
npm run catalog
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

- Os GIFs reais ficam em `public/Exercicios/`
- Depois de adicionar arquivos nessa pasta, rode `npm run catalog`
- Login com e-mail e senha (confirmação por e-mail; allowlist no Supabase)
- Treinos, histórico e medidas ficam no Postgres da conta; o treino em andamento pode ficar neste aparelho
- Setup de Auth, EasyPanel e importação por `user_id`: [docs/ops.md](docs/ops.md)
- No celular, use “Adicionar à tela inicial” para instalar o PWA
