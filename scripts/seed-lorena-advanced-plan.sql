-- TREINO AVANÇADO FEMININO — 30 DIAS for lorenamarcondes0710@gmail.com
-- Pending GIFs: E — Prancha com arraste (disco); E — Abdominal na polia (ajoelhado); E — Elevação de pernas (suspensa ou banco); E — Abdominal oblíquo (com peso); E — Prancha lateral (dinâmica); E — Bicicleta no solo; E — Vácuo abdominal (hypopressivo)
do $$
declare
  uid uuid;
begin
  select id into uid from public.profiles where email = 'lorenamarcondes0710@gmail.com';
  if uid is null then
    raise exception 'Perfil da Lorena nao encontrado';
  end if;

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    'A — Perna (Coxa)',
    'TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.

Foco do dia: quadríceps, posterior, adutores e estabilidade.',
    ARRAY['Pernas', 'Glúteos']::text[],
    ARRAY[1]::int[],
    timestamptz '2026-12-08T00:00:00.000Z',
    timestamptz '2026-12-08T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '3f794666-5ec6-47a4-92b5-87cd65f5cf2c'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    0,
    'pernas__agachamento-barra',
    'Agachamento livre (barra)',
    'Pernas',
    '/Exercicios/Pernas/Agachamento Barra.gif',
    5,
    '6-8',
    90,
    0,
    'Pés na largura do quadril, coluna neutra, desça até aproximadamente 90–100°.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'f86bc08e-0267-4133-94a7-72927b1f58ff'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    1,
    'pernas__leg-press',
    'Leg press 45° (pés médios)',
    'Pernas',
    '/Exercicios/Pernas/Leg Press.gif',
    4,
    '10-12',
    90,
    0,
    'Desça com controle, sem travar o joelho.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e55e6ba2-bcfd-41f3-8a21-ddc195fcabd5'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    2,
    'pernas__cadeira-extensora',
    'Cadeira extensora (com pausa)',
    'Pernas',
    '/Exercicios/Pernas/Cadeira extensora.gif',
    4,
    '12-15',
    45,
    0,
    'Contraia os quadríceps no topo por 2 segundos.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '1d8a67fa-965e-4eac-833e-806fa43d4897'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    3,
    'pernas__stiff-com-barra',
    'Stiff romeno (halteres ou barra)',
    'Pernas',
    '/Exercicios/Pernas/Stiff com barra.gif',
    4,
    '8-10',
    90,
    0,
    'Quadril para trás, coluna neutra, sentindo o posterior.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'd76257f8-7ac7-40a1-88ea-c30b449fde11'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    4,
    'pernas__mesa-flexora',
    'Mesa flexora',
    'Pernas',
    '/Exercicios/Pernas/Mesa flexora.gif',
    4,
    '10-12',
    45,
    0,
    'Controle total do movimento.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '3d4dbb62-6813-4aef-8bda-fd3b800998cf'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    5,
    'pernas__agachamento-bulgaro-com-halteres',
    'Afundo búlgaro (halteres)',
    'Pernas',
    '/Exercicios/Pernas/Agachamento Búlgaro com Halteres.gif',
    4,
    '8-10 cada perna',
    90,
    0,
    'Tronco levemente inclinado, joelho alinhado.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '14f96418-1528-4a26-9a46-d4d789737ae1'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    6,
    'pernas__maquina-de-aducao-de-quadril',
    'Cadeira adutora',
    'Pernas',
    '/Exercicios/Pernas/Máquina de Adução de Quadril.gif',
    3,
    '15-20',
    45,
    0,
    'Aperte bem no final.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '854020e5-08b7-4ff2-a0b0-d8316e2412a5'::uuid,
    'c8b7f162-1fb0-42f0-aa77-7d67aae4968f'::uuid,
    uid,
    7,
    'gluteos__maquina-de-abducao-de-quadril',
    'Cadeira abdutora',
    'Glúteos',
    '/Exercicios/Glúteos/Máquina de Abdução de Quadril.gif',
    3,
    '15-20',
    45,
    0,
    'Abra com controle, sem balanço.'
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    'B — Braço',
    'TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.

Foco do dia: bíceps, tríceps e definição.',
    ARRAY['Bíceps', 'Tríceps']::text[],
    ARRAY[2]::int[],
    timestamptz '2026-12-08T00:00:00.000Z',
    timestamptz '2026-12-08T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'f1d71101-a954-40ca-aa53-ef91e17a0e49'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    0,
    'biceps__rosca-direta-com-barra-w',
    'Rosca direta (barra W)',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca direta com barra w.gif',
    4,
    '8-10',
    45,
    0,
    'Cotovelos fixos, movimento controlado.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7c8e16e4-1212-4427-9e17-9aafc5511e9a'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    1,
    'biceps__rosca-com-halteres',
    'Rosca alternada (halteres)',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca com halteres.gif',
    4,
    '10-12',
    45,
    0,
    'Sem balanço, supinação total.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'a01a129b-f17b-44bf-8c21-0ad8eb062212'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    2,
    'biceps__rosca-martelo',
    'Rosca martelo',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca martelo.gif',
    3,
    '12-15',
    45,
    0,
    'Pegada neutra, foco na espessura do braço.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '59f6c30c-1c5e-4750-bece-7da41e98969f'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    3,
    'triceps__triceps-testa-com-barra',
    'Tríceps testa (barra EZ)',
    'Tríceps',
    '/Exercicios/Tríceps/Tríceps testa com barra.gif',
    4,
    '8-10',
    45,
    0,
    'Cotovelos estáveis, movimento completo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e0eac305-7ca0-42ef-9f89-fbf0945ac730'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    4,
    'triceps__triceps-pulley-corda',
    'Tríceps polia (corda)',
    'Tríceps',
    '/Exercicios/Tríceps/Tríceps pulley corda.gif',
    4,
    '12-15',
    45,
    0,
    'Separe a corda no final, contraindo o tríceps.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'ae1c5182-7459-4607-8c8f-7d6ab19a69e7'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    5,
    'triceps__mergulhos-assistidos-para-triceps',
    'Mergulho no banco (ou paralela assistida)',
    'Tríceps',
    '/Exercicios/Tríceps/Mergulhos Assistidos para Tríceps.gif',
    4,
    '10-12',
    90,
    0,
    'Desça com controle, cotovelos próximos.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '5b33a419-4f34-4fe5-b39c-bca951e7c386'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    6,
    'triceps__triceps-frances-com-halteres',
    'Tríceps francês (halter)',
    'Tríceps',
    '/Exercicios/Tríceps/Tríceps Francês com Halteres.gif',
    3,
    '12-15',
    45,
    0,
    'Movimento atrás da cabeça, sem arquear a lombar.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7403c405-acbe-4afd-b4b6-36811db91836'::uuid,
    '66757bd5-d73d-42de-a42d-7297f3fa73b1'::uuid,
    uid,
    7,
    'biceps__rosca-concentrada',
    'Rosca concentrada',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca concentrada.gif',
    3,
    '10-12 cada braço',
    45,
    0,
    'Foco total na contração do bíceps.'
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    'C — Glúteo',
    'TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.

Foco do dia: glúteo máximo, médio e mínimo.',
    ARRAY['Glúteos', 'Pernas']::text[],
    ARRAY[3]::int[],
    timestamptz '2026-12-08T00:00:00.000Z',
    timestamptz '2026-12-08T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '02f8503a-89d5-4502-b2de-1039897503f5'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    0,
    'gluteos__elevacao-pelvica-com-barra',
    'Hip thrust (barra)',
    'Glúteos',
    '/Exercicios/Glúteos/Elevação Pélvica Com Barra.gif',
    5,
    '8-12',
    90,
    0,
    'Suba com força, contraia o glúteo por 2 segundos no topo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'bd83ad01-8824-4bc8-9999-0d6eec3c7c3a'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    1,
    'gluteos__elevacao-pelvica-na-maquina-smith',
    'Elevação pélvica no Smith',
    'Glúteos',
    '/Exercicios/Glúteos/Elevação Pélvica na Máquina Smith.gif',
    4,
    '10-12',
    90,
    0,
    'Amplitude completa, sem arquear a lombar.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '13d0e8dd-614b-4fdb-b9e2-8d69541bc64b'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    2,
    'gluteos__gluteo-coice-na-maquina',
    'Cadeira glútea (coice)',
    'Glúteos',
    '/Exercicios/Glúteos/Glúteo Coice Na Máquina.gif',
    4,
    '12-15 cada perna',
    45,
    0,
    'Empurre o calcanhar para trás, sem girar o quadril.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '39123781-4d44-4b17-936f-f079e6b7d371'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    3,
    'gluteos__quatro-apoios',
    'Glúteo 4 apoios (com caneleira)',
    'Glúteos',
    '/Exercicios/Glúteos/Quatro Apoios.gif',
    4,
    '15-20 cada perna',
    45,
    0,
    'Movimento controlado, contraindo no topo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '67d5b243-49ea-46c2-b434-b81438399888'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    4,
    'gluteos__abducao-de-quadril-com-cabo',
    'Abdução no cabo (caneleira)',
    'Glúteos',
    '/Exercicios/Glúteos/Abdução de quadril com cabo.gif',
    4,
    '15-20 cada perna',
    45,
    0,
    'Mantenha o tronco estável.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '369d64f5-bc95-4cb9-8fe5-8591f6b21d73'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    5,
    'pernas__stiff-com-halter',
    'Stiff sumô (halter)',
    'Pernas',
    '/Exercicios/Pernas/Stiff com Halter.gif',
    4,
    '10-12',
    90,
    0,
    'Pernas mais abertas (stance sumô), foco em glúteo e posterior. Coluna neutra.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c038b597-9658-4d88-8957-b5a48409b050'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    6,
    'pernas__afundo-na-maquina-smith',
    'Passada no Smith (passada longa)',
    'Pernas',
    '/Exercicios/Pernas/Afundo na Máquina Smith.gif',
    3,
    '12 cada perna',
    90,
    0,
    'Passo longo, tronco levemente inclinado.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'f3d84dc8-cb79-4072-b7b8-c0a534ab322f'::uuid,
    '3df01f60-debc-4d96-a3d4-32792cd37efe'::uuid,
    uid,
    7,
    'gluteos__elevacao-pelvica-unilateral-com-barra',
    'Ponte unilateral',
    'Glúteos',
    '/Exercicios/Glúteos/Elevação Pélvica Unilateral Com Barra.gif',
    3,
    '12-15 cada perna',
    45,
    0,
    'Eleve o quadril com foco total no glúteo.'
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    'D — Costas',
    'TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.

Foco do dia: costas, trapézio e deltoide posterior.',
    ARRAY['Costas', 'Trapézio', 'Ombros']::text[],
    ARRAY[4]::int[],
    timestamptz '2026-12-08T00:00:00.000Z',
    timestamptz '2026-12-08T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '83713283-18c4-4182-90a0-ea9f16122be0'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    0,
    'costas__barra-fixa-assistida',
    'Barra fixa assistida (ou graviton)',
    'Costas',
    '/Exercicios/Costas/Barra Fixa Assistida.gif',
    4,
    '6-10',
    90,
    0,
    'Puxe o corpo controlando a descida.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'b97571a6-df0a-4a74-a564-8e0eac01a505'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    1,
    'costas__puxada-alta',
    'Puxada alta (polia frente)',
    'Costas',
    '/Exercicios/Costas/Puxada Alta.gif',
    4,
    '8-12',
    90,
    0,
    'Puxe a barra até o peito, abrindo bem as costas.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '1fae7a85-22da-4ae0-a982-1333ba5a78d7'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    2,
    'costas__remada-curvada-com-barra',
    'Remada curvada (barra)',
    'Costas',
    '/Exercicios/Costas/Remada Curvada com Barra.gif',
    4,
    '8-10',
    90,
    0,
    'Tronco inclinado, coluna neutra, contraia as costas.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '03166d9b-606b-4f95-b24e-d2c6055c864e'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    3,
    'costas__serrote',
    'Remada unilateral (halter)',
    'Costas',
    '/Exercicios/Costas/Serrote.gif',
    3,
    '10-12 cada lado',
    90,
    0,
    'Puxe com o cotovelo rente ao corpo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e583564d-a5c6-4996-a924-43b9195e0d2e'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    4,
    'costas__pullover-com-cabo',
    'Pullover (no cabo)',
    'Costas',
    '/Exercicios/Costas/Pullover com Cabo.gif',
    3,
    '12-15',
    45,
    0,
    'Movimento controlado, ativando o dorsal.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '65978d31-b612-4a33-b57d-4acdef0ff38a'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    5,
    'trapezio__voador-na-maquina-para-deltoides-posteriores',
    'Crucifixo inverso (peck deck)',
    'Trapézio',
    '/Exercicios/Trapézio/Voador na Máquina para Deltoides Posteriores.gif',
    4,
    '12-15',
    45,
    0,
    'Foco no deltoide posterior e parte superior das costas.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '445faccc-f5da-4352-99a5-74ceb9e44167'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    6,
    'costas__remada-sentada-com-cabo',
    'Remada baixa (polia)',
    'Costas',
    '/Exercicios/Costas/Remada Sentada com Cabo.gif',
    4,
    '10-12',
    90,
    0,
    'Mantenha a postura e contraia as escápulas.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'b3cf5ffd-c9cd-48e6-963a-7fd0726fc96b'::uuid,
    'a600a8b1-7402-4f2d-b550-7a879527d986'::uuid,
    uid,
    7,
    'trapezio__encolhimento-com-halteres',
    'Encolhimento (halteres)',
    'Trapézio',
    '/Exercicios/Trapézio/Encolhimento com Halteres.gif',
    3,
    '15-20',
    45,
    0,
    'Eleve e contraia o trapézio no topo.'
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    'E — Abdômen e Cintura',
    'TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.

Foco do dia: definição abdominal, cintura, core forte e postura.',
    ARRAY['Core']::text[],
    ARRAY[5]::int[],
    timestamptz '2026-12-08T00:00:00.000Z',
    timestamptz '2026-12-08T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '35371b7a-a827-40a1-8c9e-e97df0fdab01'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    0,
    null,
    'Prancha com arraste (com disco)',
    'Core',
    '',
    4,
    '30-40s',
    30,
    0,
    'Em prancha, arraste o disco + carga aos lados, ativando o core. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'bb570683-27af-49be-afde-566da73091c0'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    1,
    null,
    'Abdominal na polia (ajoelhado)',
    'Core',
    '',
    4,
    '12-15',
    45,
    0,
    'Flexione o tronco, contraindo o abdômen no final. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '94056ce6-9ca6-400f-91ce-4c797f1d6584'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    2,
    null,
    'Elevação de pernas (suspensa ou no banco)',
    'Core',
    '',
    4,
    '12-15',
    45,
    0,
    'Mantenha o abdômen contraído, sem balançar. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'ad1a3437-e674-429d-a914-ea81b30497a9'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    3,
    null,
    'Abdominal oblíquo (com peso)',
    'Core',
    '',
    3,
    '20 (10 cada lado)',
    45,
    0,
    'Rotação controlada do tronco, focando na cintura. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'bc6be609-5306-45c2-872d-5b5404e8be74'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    4,
    null,
    'Prancha lateral (dinâmica)',
    'Core',
    '',
    3,
    '30-40s cada lado',
    30,
    0,
    'Mantenha o quadril alto e contraia a lateral do abdômen. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '3ad51d11-9950-4db4-99ff-501ffdd7e560'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    5,
    null,
    'Bicicleta no solo (com controle)',
    'Core',
    '',
    3,
    '20-25',
    45,
    0,
    'Movimento alternado, levando o cotovelo ao joelho. GIF pendente: sem correspondência fiel no catálogo.'
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7b30fb65-12f7-47f9-a3e5-1c0d54c9fd51'::uuid,
    'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid,
    uid,
    6,
    null,
    'Vácuo abdominal (hypopressivo)',
    'Core',
    '',
    3,
    '30-40s',
    30,
    0,
    'Expire todo o ar, contraia o abdômen e mantenha a contração. GIF pendente: sem correspondência fiel no catálogo.'
  );

end;
$$;
