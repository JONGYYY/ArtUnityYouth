import type { Metadata } from 'next';
import RockvilleSundaysClient from './RockvilleSundaysClient';
import { WEEKLY_SERIES, seriesStatus } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sunday Card-Making at Rockville Memorial Library | ArtUnity Youth',
  description:
    'New in 2027: card-making every Sunday, 4:00 – 6:00 PM, at Rockville Memorial Library, 21 Maryland Ave, Rockville, MD 20850. Starting January 17, 2027.',
};

export default function Page() {
  return <RockvilleSundaysClient status={seriesStatus(WEEKLY_SERIES.rockvilleSundays)} />;
}
