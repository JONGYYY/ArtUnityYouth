import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminUser } from '../../../../lib/supabase/server';
import { getServiceClient } from '../../../../lib/supabase/admin';
import { toSiteStats } from '../../../../lib/content';

export const dynamic = 'force-dynamic';

const FIELDS = {
  peopleImpacted: 'people_impacted',
  artEvents: 'art_events',
  volunteers: 'volunteers',
  communityPartners: 'community_partners',
} as const;

export async function PATCH(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const supabase = getServiceClient();
  if (!supabase) return NextResponse.json({ error: 'Server not configured' }, { status: 500 });

  const body = await request.json();
  const row: Record<string, unknown> = { id: 1, updated_at: new Date().toISOString() };
  for (const [key, column] of Object.entries(FIELDS)) {
    const value = Number(body[key]);
    if (!Number.isInteger(value) || value < 0) {
      return NextResponse.json({ error: 'Each stat must be a whole number (0 or more).' }, { status: 400 });
    }
    row[column] = value;
  }

  const { data, error } = await supabase.from('site_stats').upsert(row).select().single();
  if (error) {
    const missing = error.code === 'PGRST205' || error.code === '42P01';
    return NextResponse.json(
      {
        error: missing
          ? 'The site_stats table isn’t set up yet. Run supabase/site-stats.sql in the Supabase SQL editor, then save again.'
          : error.message,
      },
      { status: 400 },
    );
  }

  revalidatePath('/');
  return NextResponse.json({ ok: true, stats: toSiteStats(data) });
}
