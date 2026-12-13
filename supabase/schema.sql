-- ClientScout schema. Run once in the Supabase SQL editor.
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  owner_id uuid not null references auth.users(id) on delete cascade,
  website text default '', product_description text default '', ideal_customer text default '',
  tone text default 'Friendly and direct', qualification_rules text default '', booking_link text default '',
  widget_key uuid not null unique default gen_random_uuid(),
  widget_greeting text default 'Hi there, how can I help?',
  created_at timestamptz not null default now()
);
create table public.memberships (
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','member')),
  primary key (org_id, user_id)
);
create index on public.memberships(user_id);

-- Written only by an administrator / service role: never by the client.
create table public.subscriptions (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','outbound','bundle','inbound')),
  status text not null default 'active' check (status in ('active','past_due','cancelled')),
  payment_reference text, current_period_end timestamptz, updated_at timestamptz not null default now()
);
create table public.usage (
  org_id uuid not null references public.organizations(id) on delete cascade,
  period text not null, ai_credits int not null default 0,
  primary key (org_id, period)
);

create or replace function public.is_member(o uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists(select 1 from memberships where org_id = o and user_id = auth.uid()) $$;

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  email text default '', phone text default '', title text default '', company text default '',
  website text default '', location text default '', source text default 'manual', notes text default '',
  status text not null default 'new' check (status in ('new','contacted','replied','qualified','meeting','won','lost','do_not_contact')),
  score int check (score between 0 and 100), score_reason text default '',
  created_at timestamptz not null default now(),
  unique (org_id, id)
);
create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  play text not null default 'Cold outbound', goal text default '',
  status text not null default 'draft' check (status in ('draft','active','paused','done')),
  steps jsonb not null default '[]', created_at timestamptz not null default now(),
  unique (org_id, id)
);
-- Composite foreign keys stop a row pointing at another organisation's lead or campaign.
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  lead_id uuid not null, campaign_id uuid,
  channel text not null default 'email' check (channel in ('email','linkedin','call','reply')),
  subject text default '', body text not null,
  status text not null default 'draft' check (status in ('draft','approved','sent','received')),
  created_at timestamptz not null default now(),
  foreign key (org_id, lead_id) references public.leads(org_id, id) on delete cascade,
  foreign key (org_id, campaign_id) references public.campaigns(org_id, id) on delete set null (campaign_id)
);
create table public.meetings (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, attendee text default '', starts_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled','held','no_show','cancelled')),
  notes text default '', created_at timestamptz not null default now()
);
create table public.calls (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  contact text not null, phone text default '',
  outcome text not null default 'queued' check (outcome in ('queued','connected','voicemail','no_answer','not_interested','booked')),
  duration_min int default 0 check (duration_min >= 0), notes text default '',
  created_at timestamptz not null default now()
);
create table public.knowledge (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, content text not null check (char_length(content) <= 60000),
  file_path text, created_at timestamptz not null default now()
);
create table public.ads (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  audience text not null, headline text not null, body text not null, cta text default '',
  created_at timestamptz not null default now()
);
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  visitor_name text default '', visitor_email text default '', transcript jsonb not null default '[]',
  qualified boolean not null default false, summary text default '',
  updated_at timestamptz not null default now(), created_at timestamptz not null default now()
);
create table public.visits (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  visitor_id text not null, url text not null, referrer text default '',
  created_at timestamptz not null default now()
);
-- Public forms on the marketing site (service role inserts only).
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null, name text not null, email text not null, company text default '', message text default '',
  created_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['leads','campaigns','messages','meetings','calls','knowledge','ads','conversations','visits'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy member_all on public.%I for all to authenticated using (public.is_member(org_id)) with check (public.is_member(org_id))', t);
    execute format('create index on public.%I (org_id, created_at desc)', t);
  end loop;
end $$;

alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage enable row level security;
alter table public.inquiries enable row level security;
create policy org_read on public.organizations for select to authenticated using (public.is_member(id));
create policy org_update on public.organizations for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy mem_read on public.memberships for select to authenticated using (user_id = auth.uid());
create policy sub_read on public.subscriptions for select to authenticated using (public.is_member(org_id));
create policy use_read on public.usage for select to authenticated using (public.is_member(org_id));

-- Every new account gets a workspace and a free plan.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare o uuid;
begin
  insert into organizations(name, owner_id)
  values (left(coalesce(nullif(new.raw_user_meta_data->>'company',''), 'My workspace'),120), new.id) returning id into o;
  insert into memberships values (o, new.id, 'owner');
  insert into subscriptions(org_id) values (o);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomically spend one AI credit; false when the monthly limit is reached.
create or replace function public.consume_ai_credit(o uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare lim int; p text := to_char(now() at time zone 'utc','YYYY-MM'); n int;
begin
  if auth.role() is distinct from 'service_role' and not is_member(o) then return false; end if;
  select case when s.status = 'active' and (s.current_period_end is null or s.current_period_end > now()) then
           case s.plan when 'bundle' then 5000 when 'outbound' then 2000 when 'inbound' then 2000 else 50 end
         else 50 end
    into lim from subscriptions s where s.org_id = o;
  insert into usage(org_id, period) values (o, p) on conflict do nothing;
  update usage set ai_credits = ai_credits + 1 where org_id = o and period = p and ai_credits < coalesce(lim,50);
  get diagnostics n = row_count;
  return n = 1;
end $$;
revoke execute on function public.consume_ai_credit(uuid) from public, anon;
grant execute on function public.consume_ai_credit(uuid) to authenticated, service_role;

-- Table permissions. RLS above still decides which rows each user can touch.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.leads, public.campaigns, public.messages, public.meetings, public.calls,
  public.knowledge, public.ads, public.conversations, public.visits to authenticated;
grant select, update on public.organizations to authenticated;
grant select on public.memberships, public.subscriptions, public.usage to authenticated;
grant all on public.organizations, public.memberships, public.subscriptions, public.usage, public.leads, public.campaigns,
  public.messages, public.meetings, public.calls, public.knowledge, public.ads, public.conversations, public.visits,
  public.inquiries to service_role;

-- Private file storage: files live under <org_id>/<name>.
insert into storage.buckets(id, name, public, file_size_limit) values ('documents','documents',false, 2097152) on conflict do nothing;
create policy docs_rw on storage.objects for all to authenticated
  using (bucket_id = 'documents' and public.is_member(((storage.foldername(name))[1])::uuid))
  with check (bucket_id = 'documents' and public.is_member(((storage.foldername(name))[1])::uuid));
