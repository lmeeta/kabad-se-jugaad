-- purpose: Phase 1 core tables, role helpers, audit triggers, and row level security policies.

create extension if not exists pgcrypto;

-- profiles: role-based access control linked to supabase auth users
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text,
  role text not null default 'volunteer' check (role in ('admin', 'team', 'volunteer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid()
    and is_active = true
  limit 1;
$$;

create or replace function public.is_team_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() in ('team', 'admin'), false);
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() = 'admin', false);
$$;

create policy "profiles_select_self_or_admin"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "profiles_update_admin_only"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "profiles_insert_admin_only"
  on public.profiles
  for insert
  to authenticated
  with check (public.is_admin());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    'volunteer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- item_categories: fixed translatable list of accepted material categories
create table if not exists public.item_categories (
  slug text primary key,
  name_en text not null,
  name_hi text not null default '',
  name_mr text not null default '',
  default_unit text not null default 'kg' check (default_unit in ('kg', 'count')),
  is_accepted_pickup boolean not null default true,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.item_categories enable row level security;

create policy "item_categories_public_read"
  on public.item_categories
  for select
  to anon, authenticated
  using (is_active = true);

create policy "item_categories_admin_manage"
  on public.item_categories
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- impact_baseline: explicit pre-platform cumulative figures
create table if not exists public.impact_baseline (
  id uuid primary key default gen_random_uuid(),
  as_of_date date not null,
  source_note text not null,
  collected_kg numeric(12, 2) not null default 0 check (collected_kg >= 0),
  diverted_kg numeric(12, 2) not null default 0 check (diverted_kg >= 0),
  distributed_kg numeric(12, 2) not null default 0 check (distributed_kg >= 0),
  families_participating integer not null default 0 check (families_participating >= 0),
  beneficiaries_reached integer not null default 0 check (beneficiaries_reached >= 0),
  is_active boolean not null default true,
  updated_by uuid references public.profiles (id),
  created_at timestamptz not null default now()
);

alter table public.impact_baseline enable row level security;

create policy "impact_baseline_team_read"
  on public.impact_baseline
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "impact_baseline_admin_write"
  on public.impact_baseline
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- import_batches: tracks historical csv imports for traceability and rollback
create table if not exists public.import_batches (
  id uuid primary key default gen_random_uuid(),
  target_table text not null check (target_table in ('collections', 'distributions')),
  filename text not null,
  row_count integer not null default 0 check (row_count >= 0),
  status text not null default 'committed' check (status in ('committed', 'rolled_back')),
  imported_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  rolled_back_at timestamptz
);

alter table public.import_batches enable row level security;

create policy "import_batches_admin_only"
  on public.import_batches
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- pickup_requests: public pickup submissions; private personal details
create table if not exists public.pickup_requests (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  phone text not null,
  email text,
  area text not null,
  address text not null,
  item_types text[] not null check (cardinality(item_types) > 0),
  preferred_slot text not null,
  notes text,
  status text not null default 'new' check (status in ('new', 'assigned', 'collected', 'cancelled')),
  assigned_to uuid references public.profiles (id),
  has_consent boolean not null default false check (has_consent = true),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.pickup_requests enable row level security;

create policy "pickup_requests_anon_insert"
  on public.pickup_requests
  for insert
  to anon, authenticated
  with check (has_consent = true);

create policy "pickup_requests_team_read"
  on public.pickup_requests
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "pickup_requests_team_update"
  on public.pickup_requests
  for update
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

-- collections: team-logged material received
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  occurred_on date not null,
  area text not null,
  category_slug text not null references public.item_categories (slug),
  unit text not null check (unit in ('kg', 'count')),
  weight_kg numeric(10, 2) check (weight_kg is null or weight_kg > 0),
  item_count integer check (item_count is null or item_count > 0),
  diverted_kg numeric(10, 2) not null default 0 check (diverted_kg >= 0),
  donor_family_count integer not null default 1 check (donor_family_count >= 0),
  pickup_request_id uuid references public.pickup_requests (id),
  source text not null default 'manual' check (source in ('manual', 'import')),
  import_batch_id uuid references public.import_batches (id),
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint collections_unit_quantity_check check (
    (unit = 'kg' and weight_kg is not null) or (unit = 'count' and item_count is not null)
  )
);

create index if not exists idx_collections_occurred_on on public.collections (occurred_on desc);
create index if not exists idx_collections_category on public.collections (category_slug);

alter table public.collections enable row level security;

create policy "collections_team_select"
  on public.collections
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "collections_team_insert"
  on public.collections
  for insert
  to authenticated
  with check (public.is_team_or_admin());

create policy "collections_team_update"
  on public.collections
  for update
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

create policy "collections_admin_delete"
  on public.collections
  for delete
  to authenticated
  using (public.is_admin());

-- distributions: team-logged items distributed and beneficiaries helped
create table if not exists public.distributions (
  id uuid primary key default gen_random_uuid(),
  occurred_on date not null,
  recipient_type text not null check (
    recipient_type in ('individual', 'partner_ngo', 'school', 'drive', 'remote_outreach')
  ),
  area text not null,
  category_slug text not null references public.item_categories (slug),
  unit text not null check (unit in ('kg', 'count')),
  weight_kg numeric(10, 2) check (weight_kg is null or weight_kg > 0),
  item_count integer check (item_count is null or item_count > 0),
  beneficiaries_count integer not null check (beneficiaries_count >= 0),
  event_label text,
  recipient_contact text,
  source text not null default 'manual' check (source in ('manual', 'import')),
  import_batch_id uuid references public.import_batches (id),
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint distributions_unit_quantity_check check (
    (unit = 'kg' and weight_kg is not null) or (unit = 'count' and item_count is not null)
  )
);

create index if not exists idx_distributions_occurred_on on public.distributions (occurred_on desc);
create index if not exists idx_distributions_category on public.distributions (category_slug);
create index if not exists idx_distributions_recipient on public.distributions (recipient_type);

alter table public.distributions enable row level security;

create policy "distributions_team_select"
  on public.distributions
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "distributions_team_insert"
  on public.distributions
  for insert
  to authenticated
  with check (public.is_team_or_admin());

create policy "distributions_team_update"
  on public.distributions
  for update
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

create policy "distributions_admin_delete"
  on public.distributions
  for delete
  to authenticated
  using (public.is_admin());

-- audit_log: immutable record of updates and deletions on impact tables
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  table_name text not null,
  record_id uuid not null,
  action text not null check (action in ('insert', 'update', 'delete')),
  old_data jsonb,
  new_data jsonb,
  actor_id uuid references public.profiles (id),
  created_at timestamptz not null default now()
);

alter table public.audit_log enable row level security;

create policy "audit_log_admin_read"
  on public.audit_log
  for select
  to authenticated
  using (public.is_admin());

create or replace function public.record_audit_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' then
    insert into public.audit_log (table_name, record_id, action, old_data, new_data, actor_id)
    values (tg_table_name, old.id, 'update', to_jsonb(old), to_jsonb(new), auth.uid());
    return new;
  elsif tg_op = 'DELETE' then
    insert into public.audit_log (table_name, record_id, action, old_data, new_data, actor_id)
    values (tg_table_name, old.id, 'delete', to_jsonb(old), null, auth.uid());
    return old;
  end if;
  return null;
end;
$$;

drop trigger if exists trg_collections_audit on public.collections;

create trigger trg_collections_audit
  after update or delete on public.collections
  for each row execute function public.record_audit_log();

drop trigger if exists trg_distributions_audit on public.distributions;

create trigger trg_distributions_audit
  after update or delete on public.distributions
  for each row execute function public.record_audit_log();

drop trigger if exists trg_impact_baseline_audit on public.impact_baseline;

create trigger trg_impact_baseline_audit
  after update or delete on public.impact_baseline
  for each row execute function public.record_audit_log();

-- contact_messages: general public enquiries
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  email text,
  phone text,
  subject text not null,
  message text not null,
  has_consent boolean not null default false check (has_consent = true),
  consent_at timestamptz not null default now(),
  is_resolved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

create policy "contact_messages_anon_insert"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (has_consent = true);

create policy "contact_messages_team_read"
  on public.contact_messages
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "contact_messages_team_update"
  on public.contact_messages
  for update
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());
