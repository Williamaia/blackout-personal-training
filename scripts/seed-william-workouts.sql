-- Recreate Treino A-E for William. Run in Supabase SQL Editor.
do $$
declare
  uid uuid;
begin
  select id into uid from public.profiles where email = 'williamaiadias@gmail.com';
  if uid is null then
    raise exception 'Perfil do William nao encontrado';
  end if;

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    'Treino A',
    'Quadríceps e glúteos.',
    ARRAY['Pernas', 'Glúteos']::text[],
    ARRAY[1]::int[],
    timestamptz '2026-12-07T00:00:00.000Z',
    timestamptz '2026-12-07T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '2a9b1364-e2bf-4400-916e-d2455e63b39b'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    0,
    'pernas__agachamento-na-maquina-hack',
    'Agachamento na Máquina Hack',
    'Pernas',
    '/Exercicios/Pernas/Agachamento na Máquina Hack.gif',
    4,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'a4dd04d7-8df5-4c6d-8116-79d21af286be'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    1,
    'pernas__leg-press',
    'Leg Press',
    'Pernas',
    '/Exercicios/Pernas/Leg Press.gif',
    4,
    '10-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '15f7e239-04e6-4c11-a698-5fee1dfc82c2'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    2,
    'pernas__cadeira-extensora',
    'Cadeira extensora',
    'Pernas',
    '/Exercicios/Pernas/Cadeira extensora.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'eb247de0-a790-453a-aa6a-487a5b1c8722'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    3,
    'pernas__afundo-com-halteres',
    'Afundo com Halteres',
    'Pernas',
    '/Exercicios/Pernas/Afundo com Halteres.gif',
    3,
    '10-12',
    75,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'dc0114ce-1dd0-44c8-91fd-b8f1b9079348'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    4,
    'gluteos__elevacao-pelvica-com-barra',
    'Elevação Pélvica Com Barra',
    'Glúteos',
    '/Exercicios/Glúteos/Elevação Pélvica Com Barra.gif',
    4,
    '10-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '19eee584-e7e2-4a01-bb81-d0d1743c44fb'::uuid,
    'dfadf01d-0386-4205-9555-c91fe3069fec'::uuid,
    uid,
    5,
    'gluteos__maquina-de-abducao-de-quadril',
    'Máquina de Abdução de Quadril',
    'Glúteos',
    '/Exercicios/Glúteos/Máquina de Abdução de Quadril.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    'Treino B',
    'Peito, costas e braços.',
    ARRAY['Peitoral', 'Costas', 'Bíceps', 'Tríceps']::text[],
    ARRAY[2]::int[],
    timestamptz '2026-12-07T00:00:00.000Z',
    timestamptz '2026-12-07T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '977fac74-74c2-4ca9-8c88-efc8db8a68f9'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    0,
    'peitoral__supino-com-halteres',
    'Supino com Halteres',
    'Peitoral',
    '/Exercicios/Peitoral/Supino com Halteres.gif',
    4,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'd4cb44c1-fd85-46e8-85cd-7fa24ea0f87f'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    1,
    'costas__puxada-alta',
    'Puxada Alta',
    'Costas',
    '/Exercicios/Costas/Puxada Alta.gif',
    4,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c3ac8544-597e-4abb-89ef-11b1c92820c8'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    2,
    'costas__remada-sentada-com-cabo',
    'Remada Sentada com Cabo',
    'Costas',
    '/Exercicios/Costas/Remada Sentada com Cabo.gif',
    3,
    '10-12',
    75,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7c34c14c-6742-493a-8572-48904119b2ba'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    3,
    'peitoral__crucifixo-com-halteres',
    'Crucifixo com halteres',
    'Peitoral',
    '/Exercicios/Peitoral/Crucifixo com halteres.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e1eb1bb2-bf5b-499c-8729-cf43b9b100bb'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    4,
    'biceps__rosca-com-barra',
    'Rosca com barra',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca com barra.gif',
    3,
    '8-12',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7a2ec5d4-2b76-4d0f-ba42-a81812f4631b'::uuid,
    '03320bdc-82da-4cf8-a145-62be3d7857f5'::uuid,
    uid,
    5,
    'triceps__triceps-pulley-corda',
    'Tríceps pulley corda',
    'Tríceps',
    '/Exercicios/Tríceps/Tríceps pulley corda.gif',
    3,
    '10-12',
    60,
    0,
    ''
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    'Treino C',
    'Posterior de coxa e glúteos.',
    ARRAY['Pernas', 'Glúteos']::text[],
    ARRAY[3]::int[],
    timestamptz '2026-12-07T00:00:00.000Z',
    timestamptz '2026-12-07T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'ce04c4ba-640f-46eb-8c00-d43e544a3afe'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    0,
    'pernas__stiff-com-barra',
    'Stiff com barra',
    'Pernas',
    '/Exercicios/Pernas/Stiff com barra.gif',
    4,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '7d30f1eb-8fd4-4210-bcb4-92f95a35102a'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    1,
    'pernas__mesa-flexora',
    'Mesa flexora',
    'Pernas',
    '/Exercicios/Pernas/Mesa flexora.gif',
    4,
    '10-12',
    75,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c666cd02-f1ec-4a48-9c7d-ddcaf9b85d8f'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    2,
    'pernas__cadeira-flexora',
    'Cadeira flexora',
    'Pernas',
    '/Exercicios/Pernas/Cadeira flexora.gif',
    3,
    '10-12',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '07d87621-a474-45e8-ac53-3a6df0fa45bd'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    3,
    'gluteos__elevacao-pelvica-com-barra',
    'Elevação Pélvica Com Barra',
    'Glúteos',
    '/Exercicios/Glúteos/Elevação Pélvica Com Barra.gif',
    4,
    '10-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'afe9a855-7578-453e-8b5a-4f2c804c141e'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    4,
    'gluteos__gluteo-coice-na-maquina',
    'Glúteo Coice Na Máquina',
    'Glúteos',
    '/Exercicios/Glúteos/Glúteo Coice Na Máquina.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '629637c8-5067-4fd3-a27a-e205c23b23ac'::uuid,
    'f8a1966c-9464-4ebb-8447-7d46110e543f'::uuid,
    uid,
    5,
    'gluteos__abducao-de-quadril-com-cabo',
    'Abdução de quadril com cabo',
    'Glúteos',
    '/Exercicios/Glúteos/Abdução de quadril com cabo.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    'Treino D',
    'Fortalecimento da canela.',
    ARRAY['Canela']::text[],
    ARRAY[4]::int[],
    timestamptz '2026-12-07T00:00:00.000Z',
    timestamptz '2026-12-07T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '68873a47-766e-4a9b-8fcd-10c98e14d697'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    0,
    'mobilidade__dorsiflexao-plantar',
    'Dorsiflexão plantar',
    'Mobilidade',
    '/Exercicios/Mobilidade/Dorsiflexão plantar.gif',
    3,
    '15-20',
    45,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '71039517-5271-44b7-a7cf-0335dbe00717'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    1,
    'mobilidade__alongamento-dos-extensores-dos-dedos-dos-pes',
    'Alongamento dos Extensores dos Dedos dos Pés',
    'Mobilidade',
    '/Exercicios/Mobilidade/Alongamento dos Extensores dos Dedos dos Pés.gif',
    3,
    '12-15',
    45,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e5c7bda8-a9f0-40e4-a01b-7c68c7aac20c'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    2,
    'mobilidade__alongamento-do-tibial-posterior',
    'Alongamento do tibial posterior',
    'Mobilidade',
    '/Exercicios/Mobilidade/Alongamento do tibial posterior.gif',
    3,
    '12-15',
    45,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '04625b80-2c6a-4978-9b0b-323e1e9a91dc'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    3,
    'panturrilhas__elevacao-de-panturrilha-na-maquina',
    'Elevação de Panturrilha na Máquina',
    'Panturrilhas',
    '/Exercicios/Panturrilhas/Elevação de Panturrilha na Máquina.gif',
    4,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '9142c42d-2244-4f8a-9f86-4d25af149508'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    4,
    'panturrilhas__elevacao-de-panturrilha-sentado-com-peso',
    'Elevação de Panturrilha Sentado com Peso',
    'Panturrilhas',
    '/Exercicios/Panturrilhas/Elevação de Panturrilha Sentado com Peso.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c2ed0cdd-fcf3-43af-b11e-05fa49d90e01'::uuid,
    '9ae23e44-f451-4784-9160-8f8e409adf9b'::uuid,
    uid,
    5,
    'mobilidade__alongamento-de-panturrilha-na-parede',
    'Alongamento de panturrilha na parede',
    'Mobilidade',
    '/Exercicios/Mobilidade/Alongamento de panturrilha na parede.gif',
    3,
    '12-15',
    45,
    0,
    ''
  );

  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
  values (
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    'Treino E',
    'Ombros, peito, costas e braços.',
    ARRAY['Ombros', 'Peitoral', 'Costas', 'Bíceps', 'Tríceps']::text[],
    ARRAY[5]::int[],
    timestamptz '2026-12-07T00:00:00.000Z',
    timestamptz '2026-12-07T00:00:00.000Z'
  )
  on conflict (id) do update set
    user_id = excluded.user_id,
    name = excluded.name,
    description = excluded.description,
    muscle_groups = excluded.muscle_groups,
    weekdays = excluded.weekdays,
    updated_at = excluded.updated_at;

  delete from public.workout_exercises where workout_id = 'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid and user_id = uid;

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c9003ae0-9d96-417e-8036-2b4754cd196b'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    0,
    'ombros__desenvolvimento-militar-com-barra',
    'Desenvolvimento militar com barra',
    'Ombros',
    '/Exercicios/Ombros/Desenvolvimento militar com barra.gif',
    4,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '83fe3ab1-880e-4742-9201-95f0e0ed3248'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    1,
    'peitoral__supino-inclinado-com-halteres',
    'Supino Inclinado com Halteres',
    'Peitoral',
    '/Exercicios/Peitoral/Supino Inclinado com Halteres.gif',
    3,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'c942193d-e275-4a9f-a9f5-b6be700a42cc'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    2,
    'costas__puxada-alta',
    'Puxada Alta',
    'Costas',
    '/Exercicios/Costas/Puxada Alta.gif',
    3,
    '8-12',
    90,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'edb7a5d9-df49-4a52-bfa6-d8b1f3187599'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    3,
    'ombros__elevacao-lateral-de-bracos-com-halteres',
    'Elevação lateral de braços com halteres',
    'Ombros',
    '/Exercicios/Ombros/Elevação lateral de braços com halteres.gif',
    3,
    '12-15',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    '813464c1-99c8-498d-8d48-73bb32e54c0d'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    4,
    'biceps__rosca-com-halteres',
    'Rosca com halteres',
    'Bíceps',
    '/Exercicios/Bíceps/Rosca com halteres.gif',
    3,
    '8-12',
    60,
    0,
    ''
  );

  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)
  values (
    'e95df228-70f9-4169-84b7-7bd126270247'::uuid,
    'ef8a16ca-9c59-46af-a333-898969e7433e'::uuid,
    uid,
    5,
    'triceps__triceps-pulley-barra',
    'Tríceps pulley barra',
    'Tríceps',
    '/Exercicios/Tríceps/Tríceps pulley barra.gif',
    3,
    '10-12',
    60,
    0,
    ''
  );

end;
$$;
