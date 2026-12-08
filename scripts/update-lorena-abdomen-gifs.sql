-- Link Treino E GIFs for Lorena. Safe to re-run.
update public.workouts
set muscle_groups = ARRAY['Abdômen']::text[]
where id = 'ff3a5c9a-4830-4a01-b5e0-392e32075f30'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__prancha-com-arraste-com-disco',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Prancha com arraste com disco.gif',
  notes = 'Em prancha, arraste o disco + carga aos lados, ativando o core.'
where id = '35371b7a-a827-40a1-8c9e-e97df0fdab01'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__abdominal-na-polia-ajoelhado',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Abdominal na polia ajoelhado.gif',
  notes = 'Flexione o tronco, contraindo o abdômen no final.'
where id = 'bb570683-27af-49be-afde-566da73091c0'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__elevacao-de-pernas',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Elevação de pernas.gif',
  notes = 'Mantenha o abdômen contraído, sem balançar.'
where id = '94056ce6-9ca6-400f-91ce-4c797f1d6584'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__abdominal-obliquo-com-peso',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Abdominal oblíquo com peso.gif',
  notes = 'Rotação controlada do tronco, focando na cintura.'
where id = 'ad1a3437-e674-429d-a914-ea81b30497a9'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__prancha-lateral-dinamica',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Prancha lateral dinâmica.gif',
  notes = 'Mantenha o quadril alto e contraia a lateral do abdômen.'
where id = 'bc6be609-5306-45c2-872d-5b5404e8be74'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__bicicleta-no-solo',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Bicicleta no solo.gif',
  notes = 'Movimento alternado, levando o cotovelo ao joelho.'
where id = '3ad51d11-9950-4db4-99ff-501ffdd7e560'::uuid;

update public.workout_exercises set
  catalog_id = 'abdomen__vacuo-abdominal',
  muscle_group = 'Abdômen',
  gif_path = '/Exercicios/Abdômen/Vácuo abdominal.gif',
  notes = 'Expire todo o ar, contraia o abdômen e mantenha a contração.'
where id = '7b30fb65-12f7-47f9-a3e5-1c0d54c9fd51'::uuid;

