import type { Metadata } from 'next';
import LunarNewYearClient from './LunarNewYearClient';
import { EVENT_SESSIONS, upcomingSessions } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Lunar New Year Celebration with Seniors at Heritage House | ArtUnity Youth',
  description:
    'Sunday, January 24, 2027, 4:00 – 6:00 PM. Youth volunteers join senior residents at Heritage House in Rockville to make Lunar New Year cards and festive art.',
};

export default function Page() {
  return <LunarNewYearClient dates={upcomingSessions(EVENT_SESSIONS.lunarNewYear)} />;
}
