-- purpose: Public aggregate-only impact views and filtered RPC (no personal data exposed).

create or replace view public.v_impact_totals as
with baseline as (
  select
    coalesce(sum(collected_kg), 0) as collected_kg,
    coalesce(sum(diverted_kg), 0) as diverted_kg,
    coalesce(sum(distributed_kg), 0) as distributed_kg,
    coalesce(sum(families_participating), 0) as families_participating,
    coalesce(sum(beneficiaries_reached), 0) as beneficiaries_reached
  from public.impact_baseline
  where is_active = true
),
live_collections as (
  select
    coalesce(sum(weight_kg), 0) as collected_kg,
    coalesce(sum(diverted_kg), 0) as diverted_kg,
    coalesce(sum(donor_family_count), 0) as families_participating,
    coalesce(sum(item_count), 0) as collected_items_count
  from public.collections
),
live_distributions as (
  select
    coalesce(sum(weight_kg), 0) as distributed_kg,
    coalesce(sum(item_count), 0) as distributed_items_count,
    coalesce(sum(beneficiaries_count), 0) as beneficiaries_reached
  from public.distributions
)
select
  (baseline.collected_kg + live_collections.collected_kg)::numeric(14, 2) as total_collected_kg,
  (baseline.diverted_kg + live_collections.diverted_kg)::numeric(14, 2) as total_diverted_kg,
  (baseline.distributed_kg + live_distributions.distributed_kg)::numeric(14, 2) as total_distributed_kg,
  (baseline.families_participating + live_collections.families_participating)::bigint as total_families,
  (baseline.beneficiaries_reached + live_distributions.beneficiaries_reached)::bigint as total_beneficiaries,
  live_collections.collected_kg::numeric(14, 2) as logged_collected_kg,
  live_collections.diverted_kg::numeric(14, 2) as logged_diverted_kg,
  live_distributions.distributed_kg::numeric(14, 2) as logged_distributed_kg,
  live_collections.collected_items_count::bigint as logged_collected_items_count,
  live_distributions.distributed_items_count::bigint as logged_distributed_items_count,
  baseline.collected_kg::numeric(14, 2) as baseline_collected_kg,
  baseline.families_participating::bigint as baseline_families,
  baseline.beneficiaries_reached::bigint as baseline_beneficiaries
from baseline, live_collections, live_distributions;

create or replace view public.v_impact_by_category as
with coll as (
  select
    category_slug,
    coalesce(sum(weight_kg), 0) as collected_kg,
    coalesce(sum(diverted_kg), 0) as diverted_kg,
    coalesce(sum(item_count), 0) as collected_count,
    count(*)::bigint as collection_entries
  from public.collections
  group by category_slug
),
dist as (
  select
    category_slug,
    coalesce(sum(weight_kg), 0) as distributed_kg,
    coalesce(sum(item_count), 0) as distributed_count,
    coalesce(sum(beneficiaries_count), 0) as beneficiaries_reached
  from public.distributions
  group by category_slug
)
select
  ic.slug,
  ic.name_en,
  ic.name_hi,
  ic.name_mr,
  ic.default_unit,
  ic.sort_order,
  coalesce(coll.collected_kg, 0)::numeric(12, 2) as collected_kg,
  coalesce(coll.diverted_kg, 0)::numeric(12, 2) as diverted_kg,
  coalesce(coll.collected_count, 0)::bigint as collected_count,
  coalesce(dist.distributed_kg, 0)::numeric(12, 2) as distributed_kg,
  coalesce(dist.distributed_count, 0)::bigint as distributed_count,
  coalesce(dist.beneficiaries_reached, 0)::bigint as beneficiaries_reached
from public.item_categories ic
left join coll on coll.category_slug = ic.slug
left join dist on dist.category_slug = ic.slug
where ic.is_active = true
order by ic.sort_order asc, ic.slug asc;

create or replace view public.v_impact_by_month as
with coll_m as (
  select
    to_char(date_trunc('month', occurred_on), 'YYYY-MM') as month_key,
    coalesce(sum(weight_kg), 0) as collected_kg,
    coalesce(sum(diverted_kg), 0) as diverted_kg,
    coalesce(sum(item_count), 0) as collected_count,
    coalesce(sum(donor_family_count), 0) as families_participating
  from public.collections
  group by 1
),
dist_m as (
  select
    to_char(date_trunc('month', occurred_on), 'YYYY-MM') as month_key,
    coalesce(sum(weight_kg), 0) as distributed_kg,
    coalesce(sum(item_count), 0) as distributed_count,
    coalesce(sum(beneficiaries_count), 0) as beneficiaries_reached
  from public.distributions
  group by 1
),
months as (
  select month_key from coll_m
  union
  select month_key from dist_m
)
select
  m.month_key,
  coalesce(c.collected_kg, 0)::numeric(12, 2) as collected_kg,
  coalesce(c.diverted_kg, 0)::numeric(12, 2) as diverted_kg,
  coalesce(c.collected_count, 0)::bigint as collected_count,
  coalesce(c.families_participating, 0)::bigint as families_participating,
  coalesce(d.distributed_kg, 0)::numeric(12, 2) as distributed_kg,
  coalesce(d.distributed_count, 0)::bigint as distributed_count,
  coalesce(d.beneficiaries_reached, 0)::bigint as beneficiaries_reached
from months m
left join coll_m c on c.month_key = m.month_key
left join dist_m d on d.month_key = m.month_key
order by m.month_key asc;

create or replace view public.v_impact_by_destination as
select
  recipient_type,
  count(*)::bigint as distribution_entries,
  coalesce(sum(weight_kg), 0)::numeric(12, 2) as distributed_kg,
  coalesce(sum(item_count), 0)::bigint as distributed_count,
  coalesce(sum(beneficiaries_count), 0)::bigint as beneficiaries_reached
from public.distributions
group by recipient_type
order by beneficiaries_reached desc, distributed_kg desc;

create or replace view public.v_impact_freshness as
with dates as (
  select max(occurred_on) as latest_collection_date, count(*)::bigint as collection_rows
  from public.collections
),
dist_dates as (
  select max(occurred_on) as latest_distribution_date, count(*)::bigint as distribution_rows
  from public.distributions
),
base_dates as (
  select max(as_of_date) as baseline_date, max(source_note) as baseline_source
  from public.impact_baseline
  where is_active = true
)
select
  greatest(
    coalesce(dates.latest_collection_date, base_dates.baseline_date),
    coalesce(dist_dates.latest_distribution_date, base_dates.baseline_date)
  ) as last_updated_on,
  dates.latest_collection_date,
  dist_dates.latest_distribution_date,
  base_dates.baseline_date,
  base_dates.baseline_source,
  dates.collection_rows,
  dist_dates.distribution_rows
from dates, dist_dates, base_dates;

grant select on public.v_impact_totals to anon, authenticated;
grant select on public.v_impact_by_category to anon, authenticated;
grant select on public.v_impact_by_month to anon, authenticated;
grant select on public.v_impact_by_destination to anon, authenticated;
grant select on public.v_impact_freshness to anon, authenticated;

-- filtered aggregate rpc for /impact date and category filters (never exposes raw rows)
create or replace function public.get_filtered_impact(
  p_start_date date default null,
  p_end_date date default null,
  p_category text default null
)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  with coll as (
    select
      occurred_on,
      category_slug,
      coalesce(weight_kg, 0) as weight_kg,
      coalesce(diverted_kg, 0) as diverted_kg,
      coalesce(item_count, 0) as item_count,
      donor_family_count
    from public.collections
    where (p_start_date is null or occurred_on >= p_start_date)
      and (p_end_date is null or occurred_on <= p_end_date)
      and (p_category is null or p_category = '' or category_slug = p_category)
  ),
  dist as (
    select
      occurred_on,
      category_slug,
      recipient_type,
      coalesce(weight_kg, 0) as weight_kg,
      coalesce(item_count, 0) as item_count,
      beneficiaries_count
    from public.distributions
    where (p_start_date is null or occurred_on >= p_start_date)
      and (p_end_date is null or occurred_on <= p_end_date)
      and (p_category is null or p_category = '' or category_slug = p_category)
  ),
  monthly as (
    select
      m.month_key,
      coalesce(sum(c.weight_kg), 0)::numeric(12, 2) as collected_kg,
      coalesce(sum(c.diverted_kg), 0)::numeric(12, 2) as diverted_kg,
      coalesce(sum(c.item_count), 0)::bigint as collected_count,
      coalesce(sum(d.weight_kg), 0)::numeric(12, 2) as distributed_kg,
      coalesce(sum(d.item_count), 0)::bigint as distributed_count,
      coalesce(sum(d.beneficiaries_count), 0)::bigint as beneficiaries_reached
    from (
      select to_char(date_trunc('month', occurred_on), 'YYYY-MM') as month_key from coll
      union
      select to_char(date_trunc('month', occurred_on), 'YYYY-MM') as month_key from dist
    ) m
    left join coll c on to_char(date_trunc('month', c.occurred_on), 'YYYY-MM') = m.month_key
    left join dist d on to_char(date_trunc('month', d.occurred_on), 'YYYY-MM') = m.month_key
    group by m.month_key
    order by m.month_key asc
  ),
  by_cat as (
    select
      ic.slug,
      ic.name_en,
      ic.name_hi,
      ic.name_mr,
      coalesce((select sum(weight_kg) from coll where category_slug = ic.slug), 0)::numeric(12, 2) as collected_kg,
      coalesce((select sum(diverted_kg) from coll where category_slug = ic.slug), 0)::numeric(12, 2) as diverted_kg,
      coalesce((select sum(item_count) from coll where category_slug = ic.slug), 0)::bigint as collected_count,
      coalesce((select sum(weight_kg) from dist where category_slug = ic.slug), 0)::numeric(12, 2) as distributed_kg,
      coalesce((select sum(beneficiaries_count) from dist where category_slug = ic.slug), 0)::bigint as beneficiaries_reached
    from public.item_categories ic
    where ic.is_active = true
      and (p_category is null or p_category = '' or ic.slug = p_category)
    order by ic.sort_order asc
  ),
  by_dest as (
    select
      recipient_type,
      count(*)::bigint as distribution_entries,
      coalesce(sum(weight_kg), 0)::numeric(12, 2) as distributed_kg,
      coalesce(sum(item_count), 0)::bigint as distributed_count,
      coalesce(sum(beneficiaries_count), 0)::bigint as beneficiaries_reached
    from dist
    group by recipient_type
    order by beneficiaries_reached desc
  )
  select jsonb_build_object(
    'summary', jsonb_build_object(
      'collected_kg', coalesce((select sum(weight_kg) from coll), 0),
      'diverted_kg', coalesce((select sum(diverted_kg) from coll), 0),
      'collected_count', coalesce((select sum(item_count) from coll), 0),
      'families_participating', coalesce((select sum(donor_family_count) from coll), 0),
      'distributed_kg', coalesce((select sum(weight_kg) from dist), 0),
      'distributed_count', coalesce((select sum(item_count) from dist), 0),
      'beneficiaries_reached', coalesce((select sum(beneficiaries_count) from dist), 0)
    ),
    'by_month', coalesce((select jsonb_agg(to_jsonb(monthly)) from monthly), '[]'::jsonb),
    'by_category', coalesce((select jsonb_agg(to_jsonb(by_cat)) from by_cat), '[]'::jsonb),
    'by_destination', coalesce((select jsonb_agg(to_jsonb(by_dest)) from by_dest), '[]'::jsonb)
  );
$$;

grant execute on function public.get_filtered_impact(date, date, text) to anon, authenticated;
