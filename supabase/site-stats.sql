-- Homepage impact stats (People Impacted, Art Events, Volunteers, Community Partners).
-- Run once in the Supabase SQL editor, then edit the numbers in Admin → Site Stats.

create table if not exists site_stats (
  id                 int primary key default 1,
  people_impacted    int not null default 3200,
  art_events         int not null default 75,
  volunteers         int not null default 165,
  community_partners int not null default 50,
  updated_at         timestamptz not null default now(),
  constraint site_stats_singleton check (id = 1)
);

alter table site_stats enable row level security;

drop policy if exists "public read site_stats" on site_stats;
create policy "public read site_stats" on site_stats for select to anon, authenticated using (true);

insert into site_stats (id) values (1) on conflict (id) do nothing;
