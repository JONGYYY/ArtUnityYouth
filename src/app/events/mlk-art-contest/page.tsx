import type { Metadata } from 'next';
import MlkContestClient from './MlkContestClient';
import { EVENT_WINDOWS, windowStatus } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Annual Martin Luther King Jr. Art Contest | ArtUnity Youth',
  description:
    'Middle school students and up: create art honoring Dr. King and celebrating diversity. Entries open January 4 – 29, 2027. Every participant earns 10 SSL hours and a certificate.',
};

export default function Page() {
  return <MlkContestClient status={windowStatus(EVENT_WINDOWS.mlkContest)} />;
}
