-- Buat bucket public untuk gambar project
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

-- Public bisa lihat/download gambar
create policy "public_read_project_images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'project-images');

-- Hanya authenticated (admin) yang bisa upload
create policy "admin_upload_project_images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'project-images');

-- Hanya authenticated (admin) yang bisa hapus
create policy "admin_delete_project_images"
on storage.objects for delete
to authenticated
using (bucket_id = 'project-images');