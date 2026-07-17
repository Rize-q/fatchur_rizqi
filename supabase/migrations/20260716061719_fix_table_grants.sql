-- Pastikan role bisa akses schema public
grant usage on schema public to anon, authenticated;

-- projects: public boleh baca, admin (authenticated) boleh semua
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

-- contact_messages: public boleh insert, admin boleh baca & update (mark as read)
grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;