-- ArtUnity Youth — Homepage Carousel slides
-- Run this once in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).
-- Safe to re-run: the table is created "if not exists" and the seed only runs while the table is empty.
-- Uploaded photos use the same public "event-photos" storage bucket as events (see schema.sql).

-- ────────────────────────────────────────────────────────────
-- Table
-- ────────────────────────────────────────────────────────────

create table if not exists carousel_slides (
  id          uuid primary key default gen_random_uuid(),
  image_url   text not null,
  caption     text not null default '',
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

-- ────────────────────────────────────────────────────────────
-- Row Level Security
-- Public (anon) can READ slides. Writes go through the admin API
-- using the service role key (which bypasses RLS).
-- ────────────────────────────────────────────────────────────

alter table carousel_slides enable row level security;

drop policy if exists "public read carousel_slides" on carousel_slides;
create policy "public read carousel_slides" on carousel_slides for select to anon, authenticated using (true);

-- ────────────────────────────────────────────────────────────
-- Seed data (mirrors FALLBACK_SLIDES in src/lib/carousel-slides.ts)
-- ────────────────────────────────────────────────────────────

insert into carousel_slides (image_url, caption, sort_order)
select v.image_url, v.caption, v.sort_order
from (values
  ('/images/about/mission.jpg',                                'Youth creating art together',                                   0),
  ('/images/carousel/hand-drawn-holiday-cards.jpg',            'Hand-drawn holiday cards made by ArtUnity Youth volunteers',    1),
  ('/images/carousel/senior-visit-dec18-group.jpg',            'Youth volunteers and senior residents waving with holiday cards', 2),
  ('/images/carousel/senior-visit-cards-table.jpg',            'Youth volunteers with handmade holiday cards at a senior residence', 3),
  ('/images/carousel/senior-visit-group.jpg',                  'Senior residents and youth volunteers sharing holiday cards',   4),
  ('/images/carousel/senior-visit-drawing.jpg',                'Making holiday cards together with senior residents',           5),
  ('/images/carousel/senior-residents-group.jpg',              'Card-making with senior residents',                             6),
  ('/images/carousel/senior-resident-sharing-card.jpg',        'Sharing a handmade card with a senior resident',                7),
  ('/images/carousel/senior-residents-card-table.jpg',         'Handmade cards at the senior residents event',                  8),
  ('/images/carousel/cub-scouts-card-making.jpg',              'Card-making with Cub Scout Pack 291',                           9),
  ('/images/events/pride-2026/pride-4.png',                    'ArtUnity Youth at PRIDE 2026',                                  10),
  ('/images/events/screen-printing/sp-1.png',                  'Screen printing at Oktoberfest',                                11),
  ('/images/events/murals/mural-2.png',                        'Love One Another mural — So What Else',                         12),
  ('/images/events/friday-cards/jul-10-2026/candid-1.png',     'Volunteers hand-illustrating encouragement cards',            13),
  ('/images/events/friday-cards/friday-3.png',                 'Friday Art & Kindness Session — group with cards',              14),
  ('/images/events/pride-2026/pride-5.png',                    'ArtUnity team and community at PRIDE',                         15),
  ('/images/events/friday-cards/jul-10-2026/candid-3.png',     'A young artist drawing a card',                                16),
  ('/images/events/murals/mural-3.png',                        'Youth painting the community mural',                           17),
  ('/images/events/friday-cards/jul-10-2026/candid-5.png',     'Cards in progress at the table',                               18),
  ('/images/events/friday-cards/friday-6.png',                 'Youth showing their handmade cards',                           19),
  ('/images/events/pride-2026/pride-1.png',                    'Chalk mural messages of love and belonging',                   20),
  ('/images/events/murals/mural-1.png',                        'Community mural celebrating unity',                            21),
  ('/images/events/pride-2026/pride-3.png',                    'Youth volunteers at the chalk mural',                          22),
  ('/images/events/screen-printing/sp-2.jpg',                  'Fresh screen prints drying',                                   23),
  ('/images/events/mlk/submission-03.png',                     'MLK art competition submission',                               24),
  ('/images/carousel/so-what-else-mural-volunteers.jpg',       'Volunteers at the "So What Else" mural',                       25),
  ('/images/carousel/young-artist-painting-mural.jpg',         'A young artist painting a community mural',                    26),
  ('/images/carousel/rockville-library-group.jpg',             'ArtUnity Youth at Rockville Memorial Library',                 27),
  ('/images/carousel/sharing-handmade-cards-library.jpg',      'Sharing handmade cards at the library',                        28),
  ('/images/carousel/holiday-cards-panorama.jpg',              'Handmade holiday cards',                                       29),
  ('/images/carousel/thanksgiving-cards.jpg',                  'Handmade Thanksgiving cards',                                  30),
  ('/images/carousel/hospital-encouragement-cards.jpg',        'Encouraging cards for kids in hospitals',                      31),
  ('/images/carousel/drawing-together-library.jpg',            'Drawing together at the library',                              32),
  ('/images/carousel/storybook-mural.jpg',                     'Storybook mural painted by youth',                             33),
  ('/images/carousel/bee-happy-cards.jpg',                     '"Bee Happy" cards made by volunteers',                         34),
  ('/images/carousel/food-drive-produce-packing.jpg',          'Volunteers packing produce at a food drive',                   35),
  ('/images/carousel/festival-rolling-ink.jpg',                'Rolling ink for a print at the festival',                      36),
  ('/images/carousel/teaching-screen-printing.jpg',            'Teaching a young artist to screen print',                      37),
  ('/images/carousel/fitzgerald-festival-screen-printing.jpg', 'Screen printing at the F. Scott Fitzgerald Literary Festival', 38),
  ('/images/carousel/drawing-together-library-2.jpg',          'Drawing together at the library',                              39)
) as v(image_url, caption, sort_order)
where not exists (select 1 from carousel_slides);
