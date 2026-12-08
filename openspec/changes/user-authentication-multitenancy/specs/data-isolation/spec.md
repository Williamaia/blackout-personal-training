# Delta for Data Isolation

## Purpose
Garantir no banco que treinos, histórico, evolução, medidas e preferências pertencem a um único `user_id` e não vazam entre pessoas.

## ADDED Requirements

### Requirement: user_id em toda entidade pessoal
Workouts, exercícios da ficha, histórico, séries registradas, recordes derivados, métricas corporais e preferências MUST ter relação com o usuário dono. Catálogo de GIFs/exercícios de demonstração MAY permanecer compartilhado e público.

#### Scenario: Inserção de treino
- **GIVEN** Lorena autenticada
- **WHEN** um treino é criado
- **THEN** a linha nasce com `user_id` = `auth.uid()` da Lorena
- **AND** William não a vê na lista

### Requirement: RLS obrigatória
A autorização MUST existir no PostgreSQL (RLS). Filtrar só no frontend é insuficiente. Políticas MUST usar `auth.uid()`, não um id enviado pelo body.

#### Scenario: Consulta cruzada
- **GIVEN** treinos do William no banco
- **WHEN** a sessão JWT é da Lorena
- **THEN** `select * from workouts` via cliente dela devolve zero linhas do William

### Requirement: Cursor e seeds no usuário certo
Cadastros futuros via prompt/Cursor MUST informar o usuário alvo (e-mail autorizado ou `user_id`). MUST NOT gravar ficha global anônima. Esta change MUST NOT implementar integração com IA.

#### Scenario: Seed deixou de ser global
- **GIVEN** um visitante sem login
- **WHEN** ele abre o site
- **THEN** não persiste Treino A–E num saco compartilhado
- **AND** a Lorena no primeiro login não herda a ficha migrada do William
