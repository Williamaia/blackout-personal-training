# Tasks

## 1. Payload do plano

- [x] 1.1 Gerar o JSON das 5 fichas A–E (39 exercícios, UUID `blackout:lorena-adv-30d:*`) e conferir nomes, séries, reps/tempo e notas técnicas contra o pedido
- [x] 1.2 Preencher o cabeçalho compartilhado (nome do plano, sáb/dom, progressão 4 semanas, orientações gerais) na `description` e conferir que aparece em A–E
- [x] 1.3 Mapear GIFs conforme `design.md`, deixar `gifPath` vazio nos 7 do Treino E (e qualquer outro sem match fiel) e listar os pendentes num comentário no payload

## 2. Persistência só na Lorena

- [ ] 2.1 Importar com `--email lorenamarcondes0710@gmail.com` (script ou SQL equivalente) e conferir `user_id` = perfil dela em `workouts` e `workout_exercises`
- [ ] 2.2 Rodar o import de novo e conferir que continuam 5 fichas do plano e 39 exercícios (sem duplicar)
- [ ] 2.3 Conferir por SQL que `williamaiadias@gmail.com` não ganhou essas linhas e que as fichas dele (se existirem) seguem iguais

## 3. App existente

- [ ] 3.1 Entrar como Lorena, abrir `/treinos` e conferir A–E com grupos musculares, séries e reps; detalhe mostra GIF quando houver e notas técnicas
- [ ] 3.2 Iniciar uma sessão, marcar série, registrar carga e concluir; conferir histórico só na conta dela
- [ ] 3.3 Entrar como William (ou inspecionar dados) e conferir que o dashboard/lista dele não mostra o plano feminino
