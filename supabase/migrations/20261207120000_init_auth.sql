-- BLACKOUT: auth, allowlist, profiles, personal data, RLS.
create extension if not exists citext with schema public;
create extension if not exists pgcrypto with schema public;

create table if not exists public.authorized_emails (
  email citext primary key,
  display_name text not null,
  created_at timestamptz not null default now(),
  created_by text
);

create table if not exists public.access_attempts (
  id uuid primary key default gen_random_uuid(),
  email text,
  auth_user_id uuid,
  reason text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email citext not null unique,
  full_name text not null default '',
  avatar_url text,
  auth_provider text,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workouts (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  description text not null default '',
  muscle_groups text[] not null default '{}'::text[],
  weekdays int[] not null default '{}'::int[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workout_exercises (
  id uuid primary key,
  workout_id uuid not null references public.workouts (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  position int not null default 0,
  catalog_id text,
  name text not null,
  muscle_group text not null default '',
  gif_path text not null default '',
  sets int not null default 0,
  reps text not null default '',
  rest_seconds int not null default 90,
  weight_kg numeric not null default 0,
  notes text not null default ''
);

create table if not exists public.history_entries (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  workout_id uuid,
  workout_name text not null,
  started_at timestamptz not null,
  finished_at timestamptz not null,
  duration_ms bigint not null default 0,
  total_volume numeric not null default 0,
  total_sets int not null default 0,
  completed_sets int not null default 0,
  payload jsonb not null default '{}'::jsonb
);

create table if not exists public.body_metrics (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null,
  weight_kg numeric,
  chest_cm numeric,
  waist_cm numeric,
  hips_cm numeric,
  arm_cm numeric,
  thigh_cm numeric,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.data_migrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source text not null,
  status text not null,
  stats jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint data_migrations_user_source_key unique (user_id, source)
);

create index if not exists workouts_user_id_idx on public.workouts (user_id);
create index if not exists workout_exercises_workout_id_idx on public.workout_exercises (workout_id);
create index if not exists workout_exercises_user_id_idx on public.workout_exercises (user_id);
create index if not exists history_entries_user_id_idx on public.history_entries (user_id, finished_at desc);
create index if not exists body_metrics_user_id_idx on public.body_metrics (user_id, date desc);
create index if not exists data_migrations_user_id_idx on public.data_migrations (user_id);

insert into public.authorized_emails (email, display_name, created_by)
values
  ('williamaiadias@gmail.com', 'William', 'seed'),
  ('lorenamarcondes0710@gmail.com', 'Lorena', 'seed'),
  ('loranamarcondes0710@gmail.com', 'Lorena', 'seed')
on conflict (email) do update
  set display_name = excluded.display_name;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists workouts_set_updated_at on public.workouts;
create trigger workouts_set_updated_at
  before update on public.workouts
  for each row execute function public.set_updated_at();

drop trigger if exists data_migrations_set_updated_at on public.data_migrations;
create trigger data_migrations_set_updated_at
  before update on public.data_migrations
  for each row execute function public.set_updated_at();

create or replace function public.is_provider_verified(u auth.users)
returns boolean
language plpgsql
stable
as $$
begin
  return u.email_confirmed_at is not null
    or coalesce((u.raw_user_meta_data->>'email_verified')::boolean, false)
    or lower(coalesce(u.raw_user_meta_data->>'email_verified', '')) in ('true', 't', '1');
end;
$$;

create or replace function public.try_create_profile(u auth.users)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  allowed public.authorized_emails%rowtype;
  verified boolean;
  provider text;
  normalized text;
begin
  if exists (select 1 from public.profiles where id = u.id) then
    return jsonb_build_object('ok', true, 'reason', 'exists');
  end if;

  if u.email is null or length(trim(u.email)) = 0 then
    insert into public.access_attempts (email, auth_user_id, reason)
    values (u.email, u.id, 'missing_email');
    return jsonb_build_object('ok', false, 'reason', 'missing_email');
  end if;

  normalized := lower(trim(u.email));
  select * into allowed from public.authorized_emails where email = normalized;

  if allowed.email is null then
    insert into public.access_attempts (email, auth_user_id, reason)
    values (normalized, u.id, 'not_allowlisted');
    return jsonb_build_object('ok', false, 'reason', 'not_allowlisted');
  end if;

  verified := public.is_provider_verified(u);
  if not verified then
    insert into public.access_attempts (email, auth_user_id, reason)
    values (normalized, u.id, 'email_not_verified');
    return jsonb_build_object('ok', false, 'reason', 'email_not_verified');
  end if;

  provider := coalesce(u.raw_app_meta_data->>'provider', 'oauth');

  insert into public.profiles (id, email, full_name, avatar_url, auth_provider, preferences)
  values (
    u.id,
    normalized,
    coalesce(nullif(allowed.display_name, ''), u.raw_user_meta_data->>'full_name', split_part(normalized, '@', 1)),
    coalesce(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture'),
    provider,
    '{}'::jsonb
  )
  on conflict (id) do nothing;

  return jsonb_build_object('ok', true, 'reason', 'created');
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.try_create_profile(new);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.claim_profile()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  u auth.users%rowtype;
begin
  if uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_authenticated');
  end if;

  select * into u from auth.users where id = uid;
  if u.id is null then
    return jsonb_build_object('ok', false, 'reason', 'missing_user');
  end if;

  return public.try_create_profile(u);
end;
$$;

create or replace function public.migrate_local_snapshot(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  profile_email text;
  existing public.data_migrations%rowtype;
  workouts_n int := 0;
  history_n int := 0;
  metrics_n int := 0;
  w jsonb;
  e jsonb;
  h jsonb;
  m jsonb;
  pos int;
  inserted int;
begin
  if uid is null then
    raise exception 'not_authenticated';
  end if;

  select email into profile_email from public.profiles where id = uid;
  if profile_email is null or lower(profile_email::text) <> 'williamaiadias@gmail.com' then
    raise exception 'migration_not_allowed';
  end if;

  select * into existing
  from public.data_migrations
  where user_id = uid and source = 'localstorage-v1';

  if existing.status in ('done', 'skipped_empty') then
    return jsonb_build_object('status', existing.status, 'stats', existing.stats);
  end if;

  if payload is null
     or (
       coalesce(jsonb_array_length(payload->'workouts'), 0) = 0
       and coalesce(jsonb_array_length(payload->'history'), 0) = 0
       and coalesce(jsonb_array_length(payload->'metrics'), 0) = 0
     ) then
    insert into public.data_migrations (user_id, source, status, stats)
    values (uid, 'localstorage-v1', 'skipped_empty', '{"workouts":0,"history":0,"metrics":0}'::jsonb)
    on conflict (user_id, source) do update
      set status = excluded.status,
          stats = excluded.stats;
    return jsonb_build_object('status', 'skipped_empty', 'stats', '{"workouts":0,"history":0,"metrics":0}'::jsonb);
  end if;

  for w in select value from jsonb_array_elements(coalesce(payload->'workouts', '[]'::jsonb)) as t(value)
  loop
    insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)
    values (
      (w->>'id')::uuid,
      uid,
      coalesce(nullif(w->>'name', ''), 'Treino'),
      coalesce(w->>'description', ''),
      coalesce(array(select jsonb_array_elements_text(coalesce(w->'muscleGroups', '[]'::jsonb))), '{}'::text[]),
      coalesce(array(select jsonb_array_elements_text(coalesce(w->'weekdays', '[]'::jsonb))::int), '{}'::int[]),
      coalesce((w->>'createdAt')::timestamptz, now()),
      coalesce((w->>'updatedAt')::timestamptz, now())
    )
    on conflict (id) do nothing;
    get diagnostics inserted = row_count;
    workouts_n := workouts_n + inserted;

    pos := 0;
    for e in select value from jsonb_array_elements(coalesce(w->'exercises', '[]'::jsonb)) as t(value)
    loop
      insert into public.workout_exercises (
        id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path,
        sets, reps, rest_seconds, weight_kg, notes
      )
      values (
        (e->>'id')::uuid,
        (w->>'id')::uuid,
        uid,
        pos,
        nullif(e->>'catalogId', ''),
        coalesce(e->>'name', ''),
        coalesce(e->>'muscleGroup', ''),
        coalesce(e->>'gifPath', ''),
        coalesce((e->>'sets')::int, 0),
        coalesce(e->>'reps', ''),
        coalesce((e->>'restSeconds')::int, 90),
        coalesce((e->>'weightKg')::numeric, 0),
        coalesce(e->>'notes', '')
      )
      on conflict (id) do nothing;
      pos := pos + 1;
    end loop;
  end loop;

  for h in select value from jsonb_array_elements(coalesce(payload->'history', '[]'::jsonb)) as t(value)
  loop
    insert into public.history_entries (
      id, user_id, workout_id, workout_name, started_at, finished_at,
      duration_ms, total_volume, total_sets, completed_sets, payload
    )
    values (
      (h->>'id')::uuid,
      uid,
      nullif(h->>'workoutId', '')::uuid,
      coalesce(h->>'workoutName', ''),
      coalesce((h->>'startedAt')::timestamptz, now()),
      coalesce((h->>'finishedAt')::timestamptz, now()),
      coalesce((h->>'durationMs')::bigint, 0),
      coalesce((h->>'totalVolume')::numeric, 0),
      coalesce((h->>'totalSets')::int, 0),
      coalesce((h->>'completedSets')::int, 0),
      h
    )
    on conflict (id) do nothing;
    get diagnostics inserted = row_count;
    history_n := history_n + inserted;
  end loop;

  for m in select value from jsonb_array_elements(coalesce(payload->'metrics', '[]'::jsonb)) as t(value)
  loop
    insert into public.body_metrics (
      id, user_id, date, weight_kg, chest_cm, waist_cm, hips_cm, arm_cm, thigh_cm, notes
    )
    values (
      (m->>'id')::uuid,
      uid,
      left(coalesce(m->>'date', to_char(now(), 'YYYY-MM-DD')), 10)::date,
      nullif(m->>'weightKg', '')::numeric,
      nullif(m->>'chestCm', '')::numeric,
      nullif(m->>'waistCm', '')::numeric,
      nullif(m->>'hipsCm', '')::numeric,
      nullif(m->>'armCm', '')::numeric,
      nullif(m->>'thighCm', '')::numeric,
      m->>'notes'
    )
    on conflict (id) do nothing;
    get diagnostics inserted = row_count;
    metrics_n := metrics_n + inserted;
  end loop;

  if payload ? 'profile' then
    update public.profiles
    set
      full_name = coalesce(nullif(payload->'profile'->>'displayName', ''), full_name),
      preferences = coalesce(payload->'profile', preferences),
      updated_at = now()
    where id = uid;
  end if;

  insert into public.data_migrations (user_id, source, status, stats)
  values (
    uid,
    'localstorage-v1',
    'done',
    jsonb_build_object('workouts', workouts_n, 'history', history_n, 'metrics', metrics_n)
  )
  on conflict (user_id, source) do update
    set status = 'done',
        stats = excluded.stats;

  return jsonb_build_object(
    'status', 'done',
    'stats', jsonb_build_object('workouts', workouts_n, 'history', history_n, 'metrics', metrics_n)
  );
end;
$$;

alter table public.authorized_emails enable row level security;
alter table public.authorized_emails force row level security;
alter table public.access_attempts enable row level security;
alter table public.access_attempts force row level security;
alter table public.profiles enable row level security;
alter table public.profiles force row level security;
alter table public.workouts enable row level security;
alter table public.workouts force row level security;
alter table public.workout_exercises enable row level security;
alter table public.workout_exercises force row level security;
alter table public.history_entries enable row level security;
alter table public.history_entries force row level security;
alter table public.body_metrics enable row level security;
alter table public.body_metrics force row level security;
alter table public.data_migrations enable row level security;
alter table public.data_migrations force row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "workouts_all_own" on public.workouts;
create policy "workouts_all_own"
  on public.workouts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "workout_exercises_all_own" on public.workout_exercises;
create policy "workout_exercises_all_own"
  on public.workout_exercises for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "history_entries_all_own" on public.history_entries;
create policy "history_entries_all_own"
  on public.history_entries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "body_metrics_all_own" on public.body_metrics;
create policy "body_metrics_all_own"
  on public.body_metrics for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "data_migrations_select_own" on public.data_migrations;
create policy "data_migrations_select_own"
  on public.data_migrations for select
  using (auth.uid() = user_id);

drop policy if exists "data_migrations_insert_own" on public.data_migrations;
create policy "data_migrations_insert_own"
  on public.data_migrations for insert
  with check (auth.uid() = user_id);

drop policy if exists "data_migrations_update_own" on public.data_migrations;
create policy "data_migrations_update_own"
  on public.data_migrations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

revoke all on table public.authorized_emails from anon, authenticated;
revoke all on table public.access_attempts from anon, authenticated;
grant select, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.workouts to authenticated;
grant select, insert, update, delete on table public.workout_exercises to authenticated;
grant select, insert, update, delete on table public.history_entries to authenticated;
grant select, insert, update, delete on table public.body_metrics to authenticated;
grant select, insert, update on table public.data_migrations to authenticated;
grant execute on function public.claim_profile() to authenticated;
grant execute on function public.migrate_local_snapshot(jsonb) to authenticated;
revoke execute on function public.try_create_profile(auth.users) from anon, authenticated;
revoke execute on function public.handle_new_user() from anon, authenticated;
revoke execute on function public.is_provider_verified(auth.users) from anon, authenticated;
