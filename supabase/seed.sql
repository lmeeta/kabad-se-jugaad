-- DEMO / SEED DATA ONLY — NEVER RUN IN PRODUCTION WITHOUT REVIEWING BASELINE NUMBERS.
-- Categories are safe for production; sample collections and distributions below are demo records.

insert into public.item_categories (slug, name_en, name_hi, name_mr, default_unit, is_accepted_pickup, sort_order)
values
  ('clothes', 'Clothes & Blankets', '', '', 'kg', true, 1),
  ('books_toys', 'Books, Bags & Toys', '', '', 'kg', true, 2),
  ('utensils', 'Utensils & Kitchenware', '', '', 'kg', true, 3),
  ('furniture', 'Furniture & Woodwork', '', '', 'kg', true, 4),
  ('plastic_goods', 'Plastic Household Goods', '', '', 'kg', true, 5),
  ('cycles', 'Bicycles (Cycle Bank)', '', '', 'count', true, 6),
  ('electronics', 'Small Appliances & Electronics', '', '', 'count', true, 7),
  ('household_misc', 'Other Household Essentials', '', '', 'kg', true, 8)
on conflict (slug) do update set
  name_en = excluded.name_en,
  default_unit = excluded.default_unit,
  sort_order = excluded.sort_order;

-- Approved opening figures from Tech4Hope Proposal (Oct 2026)
insert into public.impact_baseline (
  as_of_date,
  source_note,
  collected_kg,
  diverted_kg,
  distributed_kg,
  families_participating,
  beneficiaries_reached,
  is_active
)
values (
  '2026-10-23',
  'Tech4Hope Proposal Oct 2026 approved baseline (350+ tonnes cumulative, 4,500+ families, ~5,000 beneficiaries)',
  350000.00,
  350000.00,
  320000.00,
  4500,
  5000,
  true
);

-- DEMO COLLECTIONS (marked source = 'import' for easy cleanup before launch)
insert into public.collections (occurred_on, area, category_slug, unit, weight_kg, item_count, diverted_kg, donor_family_count, source, notes)
values
  ('2026-10-28', 'Dharampeth, Nagpur', 'clothes', 'kg', 840.00, null, 820.00, 42, 'import', 'DEMO: Diwali collection drive'),
  ('2026-11-04', 'Ramdaspeth, Nagpur', 'books_toys', 'kg', 510.00, null, 510.00, 28, 'import', 'DEMO: School kit sorting'),
  ('2026-11-12', 'Sitabuldi, Nagpur', 'utensils', 'kg', 620.00, null, 620.00, 31, 'import', 'DEMO: Household utensils'),
  ('2026-11-19', 'Bajaj Nagar, Nagpur', 'cycles', 'count', null, 14, 180.00, 14, 'import', 'DEMO: Cycle Bank donations'),
  ('2026-11-26', 'Civil Lines, Nagpur', 'furniture', 'kg', 930.00, null, 910.00, 19, 'import', 'DEMO: Wooden chairs and desks'),
  ('2026-12-03', 'Pratap Nagar, Nagpur', 'plastic_goods', 'kg', 460.00, null, 450.00, 26, 'import', 'DEMO: Buckets and storage'),
  ('2026-12-10', 'Laxmi Nagar, Nagpur', 'clothes', 'kg', 1120.00, null, 1100.00, 58, 'import', 'DEMO: Winter blanket & sweater drive');

-- DEMO DISTRIBUTIONS (marked source = 'import' for easy cleanup before launch)
insert into public.distributions (occurred_on, recipient_type, area, category_slug, unit, weight_kg, item_count, beneficiaries_count, event_label, source, notes)
values
  ('2026-10-31', 'remote_outreach', 'Gadchiroli Villages', 'clothes', 'kg', 780.00, null, 240, 'Khushiyon Ki Diwali', 'import', 'DEMO: Diwali outreach'),
  ('2026-11-08', 'school', 'Hingna ZP School', 'books_toys', 'kg', 490.00, null, 135, 'School Kit Handover', 'import', 'DEMO: Uniforms, books, bags'),
  ('2026-11-22', 'school', 'Kamptee Block', 'cycles', 'count', null, 12, 12, 'Cycle Bank Drive', 'import', 'DEMO: Student bicycles'),
  ('2026-12-01', 'partner_ngo', 'Nagpur East Shelter', 'utensils', 'kg', 560.00, null, 95, 'Partner NGO Handover', 'import', 'DEMO: Kitchen sets'),
  ('2026-12-12', 'drive', 'Futala Outreach Camp', 'clothes', 'kg', 980.00, null, 310, 'Winter Kambal Drive', 'import', 'DEMO: Winter blankets & sweaters');
