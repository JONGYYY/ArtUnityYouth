import HomeClient from './HomeClient';
import { formatStatsUpdated, getCarouselSlides, getSiteStats } from '../lib/content';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [slides, stats] = await Promise.all([getCarouselSlides(), getSiteStats()]);
  return <HomeClient slides={slides} stats={stats} statsUpdated={formatStatsUpdated(stats.updatedAt)} />;
}
