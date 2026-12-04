import StatsManager from '../../../components/admin/StatsManager';
import { getServiceClient } from '../../../lib/supabase/admin';
import { FALLBACK_STATS, formatStatsUpdated, toSiteStats, type SiteStats } from '../../../lib/content';

export const dynamic = 'force-dynamic';

async function fetchStats(): Promise<{ stats: SiteStats; tableReady: boolean }> {
  const supabase = getServiceClient();
  if (!supabase) return { stats: FALLBACK_STATS, tableReady: false };
  const { data, error } = await supabase.from('site_stats').select('*').eq('id', 1).maybeSingle();
  if (error) return { stats: FALLBACK_STATS, tableReady: false };
  return { stats: toSiteStats(data) ?? FALLBACK_STATS, tableReady: true };
}

export default async function AdminStatsPage() {
  const { stats, tableReady } = await fetchStats();
  return <StatsManager stats={stats} updatedLabel={formatStatsUpdated(stats.updatedAt)} tableReady={tableReady} />;
}
