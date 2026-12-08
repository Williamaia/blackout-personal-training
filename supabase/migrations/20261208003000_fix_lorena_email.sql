-- Correct Lorena's Gmail (lorena, not lorana). Keep the old row so existing DBs stay valid.
insert into public.authorized_emails (email, display_name, created_by)
values ('lorenamarcondes0710@gmail.com', 'Lorena', 'ops')
on conflict (email) do update
  set display_name = excluded.display_name;
