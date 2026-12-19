import HomeClient from './HomeClient';
import { formatStatsUpdated, getCarouselSlides, getSiteStats, getSiteUpdatedAt } from '../lib/content';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [slides, stats] = await Promise.all([getCarouselSlides(), getSiteStats()]);
  const updatedAt = await getSiteUpdatedAt(stats.updatedAt);
  return <HomeClient slides={slides} stats={stats} statsUpdated={formatStatsUpdated(updatedAt)} />;
}
