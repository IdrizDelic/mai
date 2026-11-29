grant select on table public.notes to anon;

create policy "public can read notes"
on public.notes
for select
to anon
using (true);