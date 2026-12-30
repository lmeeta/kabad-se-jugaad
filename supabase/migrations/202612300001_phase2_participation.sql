-- purpose: Phase 2 participation tables (volunteers, events, event registrations, gallery, stories, report months), event linking, aggregate views, storage bucket, and row level security policies.

-- volunteers: public volunteer sign-ups; private contact details (team and admin only)
create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  skills text not null default '',
  availability text not null,
  affiliation text,
  heard_about text not null check (
    heard_about in (
      'whatsapp',
      'instagram',
      'friend_family',
      'college_company',
      'news_print',
      'walk_in',
      'other'
    )
  ),
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'active', 'inactive')),
  has_consent boolean not null default false check (has_consent = true),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_volunteers_status on public.volunteers (status);
create index if not exists idx_volunteers_heard_about on public.volunteers (heard_about);

alter table public.volunteers enable row level security;

create policy "volunteers_anon_insert"
  on public.volunteers
  for insert
  to anon, authenticated
  with check (has_consent = true);

create policy "volunteers_team_read"
  on public.volunteers
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "volunteers_team_update"
  on public.volunteers
  for update
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

create policy "volunteers_admin_delete"
  on public.volunteers
  for delete
  to authenticated
  using (public.is_admin());

-- events: drives, collection camps, and past community events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_hi text not null default '',
  title_mr text not null default '',
  summary_en text not null default '',
  summary_hi text not null default '',
  summary_mr text not null default '',
  description_en text not null default '',
  description_hi text not null default '',
  description_mr text not null default '',
  location text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  cover_image_url text,
  gallery_urls jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  is_past boolean not null default false,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_events_starts_at on public.events (starts_at desc);
create index if not exists idx_events_published on public.events (is_published);

alter table public.events enable row level security;

create policy "events_public_read"
  on public.events
  for select
  to anon, authenticated
  using (is_published = true or public.is_team_or_admin());

create policy "events_team_manage"
  on public.events
  for all
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

-- event_registrations: public sign-ups for an event (team and admin read only)
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  attendee_name text not null,
  phone text not null,
  email text,
  guests_count integer not null default 1 check (guests_count between 1 and 20),
  notes text,
  has_consent boolean not null default false check (has_consent = true),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_event_registrations_event on public.event_registrations (event_id);

alter table public.event_registrations enable row level security;

create policy "event_registrations_anon_insert"
  on public.event_registrations
  for insert
  to anon, authenticated
  with check (
    has_consent = true
    and exists (
      select 1
      from public.events e
      where e.id = event_id
        and e.is_published = true
    )
  );

create policy "event_registrations_team_read"
  on public.event_registrations
  for select
  to authenticated
  using (public.is_team_or_admin());

create policy "event_registrations_admin_delete"
  on public.event_registrations
  for delete
  to authenticated
  using (public.is_admin());

-- link collections & distributions optionally to an event (F2.3)
alter table public.collections
  add column if not exists event_id uuid references public.events (id) on delete set null;

alter table public.distributions
  add column if not exists event_id uuid references public.events (id) on delete set null;

create index if not exists idx_collections_event_id on public.collections (event_id);
create index if not exists idx_distributions_event_id on public.distributions (event_id);

-- public aggregate impact per published event (zero personal data)
create or replace view public.v_event_impact
with (security_invoker = false)
as
select
  e.id as event_id,
  e.slug,
  coalesce((select sum(c.weight_kg) from public.collections c where c.event_id = e.id), 0) as collected_kg,
  coalesce((select sum(c.item_count) from public.collections c where c.event_id = e.id), 0) as collected_count,
  coalesce((select sum(d.weight_kg) from public.distributions d where d.event_id = e.id), 0) as distributed_kg,
  coalesce((select sum(d.beneficiaries_count) from public.distributions d where d.event_id = e.id), 0) as beneficiaries_reached
from public.events e
where e.is_published = true;

grant select on public.v_event_impact to anon, authenticated;

-- gallery_items: upcycled creations showcase (F2.5)
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_hi text not null default '',
  title_mr text not null default '',
  story_en text not null default '',
  story_hi text not null default '',
  story_mr text not null default '',
  category_slug text not null default 'clothes',
  howto_steps_en text not null default '',
  howto_steps_hi text not null default '',
  howto_steps_mr text not null default '',
  image_url text not null,
  image_alt_en text not null default '',
  image_alt_hi text not null default '',
  image_alt_mr text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_gallery_items_published on public.gallery_items (is_published, sort_order);

alter table public.gallery_items enable row level security;

create policy "gallery_items_public_read"
  on public.gallery_items
  for select
  to anon, authenticated
  using (is_published = true or public.is_team_or_admin());

create policy "gallery_items_team_manage"
  on public.gallery_items
  for all
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

-- stories: real community impact stories with consent tracking (F2.7)
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_hi text not null default '',
  title_mr text not null default '',
  summary_en text not null default '',
  summary_hi text not null default '',
  summary_mr text not null default '',
  body_en text not null default '',
  body_hi text not null default '',
  body_mr text not null default '',
  featured_name text,
  location_label text not null default 'Nagpur',
  image_url text,
  image_alt text not null default '',
  has_featured_consent boolean not null default true check (has_featured_consent = true),
  consent_recorded_at timestamptz not null default now(),
  is_featured_on_dashboard boolean not null default false,
  is_published boolean not null default false,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_stories_published on public.stories (is_published, is_featured_on_dashboard);

alter table public.stories enable row level security;

create policy "stories_public_read"
  on public.stories
  for select
  to anon, authenticated
  using (is_published = true or public.is_team_or_admin());

create policy "stories_team_manage"
  on public.stories
  for all
  to authenticated
  using (public.is_team_or_admin())
  with check (public.is_team_or_admin());

-- report_months: admin-finalised monthly aggregate snapshots (F2.6)
create table if not exists public.report_months (
  month_key text primary key check (month_key ~ '^\d{4}-\d{2}$'),
  is_finalised boolean not null default false,
  finalised_at timestamptz,
  finalised_by uuid references public.profiles (id),
  snapshot_json jsonb not null default '{}'::jsonb,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.report_months enable row level security;

create policy "report_months_public_finalised_read"
  on public.report_months
  for select
  to anon, authenticated
  using (is_finalised = true or public.is_team_or_admin());

create policy "report_months_admin_manage"
  on public.report_months
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- rpc helper: compute exact aggregate snapshot for a YYYY-MM month (no personal data)
create or replace function public.get_monthly_aggregate_report(p_month_key text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_start date;
  v_end date;
  v_summary jsonb;
  v_categories jsonb;
  v_destinations jsonb;
begin
  if p_month_key !~ '^\d{4}-\d{2}$' then
    raise exception 'Invalid month key: %', p_month_key;
  end if;

  v_start := to_date(p_month_key || '-01', 'YYYY-MM-DD');
  v_end := (v_start + interval '1 month' - interval '1 day')::date;

  select jsonb_build_object(
    'monthKey', p_month_key,
    'collectedKg', coalesce((select sum(weight_kg) from public.collections where occurred_on between v_start and v_end), 0),
    'divertedKg', coalesce((select sum(diverted_kg) from public.collections where occurred_on between v_start and v_end), 0),
    'collectedCount', coalesce((select sum(item_count) from public.collections where occurred_on between v_start and v_end), 0),
    'familiesParticipating', coalesce((select sum(donor_family_count) from public.collections where occurred_on between v_start and v_end), 0),
    'distributedKg', coalesce((select sum(weight_kg) from public.distributions where occurred_on between v_start and v_end), 0),
    'distributedCount', coalesce((select sum(item_count) from public.distributions where occurred_on between v_start and v_end), 0),
    'beneficiariesReached', coalesce((select sum(beneficiaries_count) from public.distributions where occurred_on between v_start and v_end), 0)
  ) into v_summary;

  select coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb)
  into v_categories
  from (
    select
      ic.slug,
      ic.name_en,
      ic.name_hi,
      ic.name_mr,
      coalesce(sum(col.weight_kg), 0) as collected_kg,
      coalesce(sum(col.diverted_kg), 0) as diverted_kg,
      coalesce(sum(col.item_count), 0) as collected_count,
      coalesce((
        select sum(d.weight_kg)
        from public.distributions d
        where d.category_slug = ic.slug and d.occurred_on between v_start and v_end
      ), 0) as distributed_kg,
      coalesce((
        select sum(d.beneficiaries_count)
        from public.distributions d
        where d.category_slug = ic.slug and d.occurred_on between v_start and v_end
      ), 0) as beneficiaries_reached
    from public.item_categories ic
    left join public.collections col
      on col.category_slug = ic.slug
      and col.occurred_on between v_start and v_end
    where ic.is_active = true
    group by ic.slug, ic.name_en, ic.name_hi, ic.name_mr, ic.sort_order
    order by ic.sort_order asc
  ) c;

  select coalesce(jsonb_agg(row_to_json(d)), '[]'::jsonb)
  into v_destinations
  from (
    select
      recipient_type,
      count(*) as distribution_entries,
      coalesce(sum(weight_kg), 0) as distributed_kg,
      coalesce(sum(item_count), 0) as distributed_count,
      coalesce(sum(beneficiaries_count), 0) as beneficiaries_reached
    from public.distributions
    where occurred_on between v_start and v_end
    group by recipient_type
    order by beneficiaries_reached desc
  ) d;

  return jsonb_build_object(
    'summary', v_summary,
    'byCategory', v_categories,
    'byDestination', v_destinations
  );
end;
$$;

grant execute on function public.get_monthly_aggregate_report(text) to anon, authenticated;

-- public-media bucket for resized event, gallery, and story photography
insert into storage.buckets (id, name, public)
values ('public-media', 'public-media', true)
on conflict (id) do nothing;

create policy "public_media_public_select"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'public-media');

create policy "public_media_team_insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'public-media' and public.is_team_or_admin());

create policy "public_media_team_update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'public-media' and public.is_team_or_admin())
  with check (bucket_id = 'public-media' and public.is_team_or_admin());

create policy "public_media_team_delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'public-media' and public.is_team_or_admin());
