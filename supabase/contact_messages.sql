alter table public.contact_messages enable row level security;
alter table public.contact_messages force row level security;

revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon;

do $$
declare
  pol record;
begin
  for pol in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'contact_messages'
  loop
    execute format('drop policy %I on public.contact_messages', pol.policyname);
  end loop;

  if exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'contact_messages'
  ) then
    alter publication supabase_realtime drop table public.contact_messages;
  end if;
end $$;

create policy contact_messages_insert
on public.contact_messages
for insert
to anon
with check (
  char_length(name) between 1 and 120
  and char_length(email) between 3 and 200
  and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  and char_length(coalesce(subject, '')) <= 160
  and char_length(message) between 1 and 500
);
