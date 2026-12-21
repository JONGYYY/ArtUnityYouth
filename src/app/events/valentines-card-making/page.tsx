import type { Metadata } from 'next';
import ValentinesClient from './ValentinesClient';
import { EVENT_SESSIONS, upcomingSessions } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Valentine's Card-Making with Seniors at The Gardens of Traville | ArtUnity Youth",
  description:
    "Friday, February 12, 2027, 4:00 – 6:00 PM. Youth volunteers join senior residents at The Gardens of Traville to make Valentine's cards for their family and loved ones.",
};

export default function Page() {
  return <ValentinesClient dates={upcomingSessions(EVENT_SESSIONS.valentines)} />;
}
