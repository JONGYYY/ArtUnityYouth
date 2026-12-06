import CubScoutClient from './CubScoutClient';
import { EVENT_SESSIONS, upcomingSessions } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export default function Page() {
  return <CubScoutClient dates={upcomingSessions(EVENT_SESSIONS.cubScouts)} />;
}
