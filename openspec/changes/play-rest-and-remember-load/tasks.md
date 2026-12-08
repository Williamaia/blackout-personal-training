# Tasks

## 1. Descanso com Play

- [x] 1.1 `createRestTimer` nascer parado (`running: false`, `endsAt: null`) e conferir que o check com `autoStartRest` abre o card em 90s sem contar
- [x] 1.2 Play no centro do relógio (ícone + rótulo Play/Pausar), +15s e encerrar na fileira; conferir no browser que Play inicia e Pause para
- [x] 1.3 Com `autoStartRest` desligado, o check não abre o card; conferir no perfil

## 2. Memória de carga e reps

- [x] 2.1 `createSessionFromWorkout` preencher reps/carga pelo último set concluído (`workoutExerciseId`, senão `catalogId`, senão ficha) e conferir segundo treino do Hack com 10×40
- [x] 2.2 `updateSet` copiar reps/carga para séries posteriores incompletas e conferir série 1 em 42,5 kg refletida em 2–4
- [x] 2.3 Ao finalizar, gravar `weight_kg` da última série concluída na ficha (sem mudar o texto-alvo de reps) e conferir no detalhe do treino e no Supabase

## 3. Isolamento

- [x] 3.1 Conferir que a identidade visual, GIFs e a change `intelligent-workout-timers` não foram mexidos
- [x] 3.2 `npx @fission-ai/openspec validate play-rest-and-remember-load --all` passa
